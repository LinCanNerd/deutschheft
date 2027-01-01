package io.github.lincannerd.deutschheft;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.net.URLConnection;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.GeneralSecurityException;
import java.security.PublicKey;
import java.security.Signature;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Newer web files (words, lessons, screens) than the ones in the APK, downloaded from the project's GitHub release.
 *
 * publish_update.py makes the download: 2 bytes signature length, the signature, then the signed part: 8 bytes version,
 * 4 bytes wrapper level, and a zip of the files. It is signed with the key that signs the APK, so nothing else is accepted.
 *
 * On the phone, "next" holds a complete download until the app opens again, and "current" the files in use. A version that
 * doesn't start is dropped and never downloaded again; the app goes back to the files in the APK. Plain Java, without Android classes.
 */
final class WebUpdate {
    static final int LATEST = 0, READY = 1, NEEDS_APK = 2;
    private static final int MAX_BYTES = 16 << 20, MAX_STARTS = 2;
    private static final String VERSION = ".version", UNPROVEN = ".unproven"; // UNPROVEN counts starts until the page confirms one

    private final File current, next, unpacking, bad;
    private final PublicKey key;
    private final long apkVersion;
    private final int level;

    WebUpdate(File dir, PublicKey key, long apkVersion, int level) {
        current = new File(dir, "current");
        next = new File(dir, "next");
        unpacking = new File(dir, "unpacking");
        bad = new File(dir, "bad");
        this.key = key;
        this.apkVersion = apkVersion;
        this.level = level;
    }

    /** Call right before the page loads: switches to a finished download, and away from files that are broken or older than the APK. */
    synchronized void begin() {
        try {
            if (ready()) {
                delete(current);
                if (!next.renameTo(current)) throw new IOException("can't switch to the update");
            }
            if (!current.exists()) return;
            File unproven = new File(current, UNPROVEN);
            if (number(new File(current, VERSION)) <= apkVersion) delete(current);
            else if (unproven.exists()) {
                long starts = number(unproven);
                if (starts >= MAX_STARTS) reject();
                else write(unproven, starts + 1);
            }
        } catch (IOException e) {
            delete(current);
        }
    }

    /** The page is up and running, so this version can stay. */
    synchronized void confirm() {
        new File(current, UNPROVEN).delete();
    }

    /** Goes back to the files in the APK for good. */
    synchronized void reject() {
        try {
            write(bad, number(new File(current, VERSION)));
        } catch (IOException e) {
            // it may be downloaded once more
        }
        delete(current);
    }

    synchronized boolean ready() {
        return number(new File(next, VERSION)) > apkVersion;
    }

    synchronized boolean active() {
        return current.exists();
    }

    /** Minutes since 1970, like the APK's version code. */
    synchronized long version() {
        return Math.max(apkVersion, number(new File(current, VERSION)));
    }

    /** The downloaded file, or null to use the one in the APK. */
    synchronized File file(String path) {
        File f = new File(current, path);
        return !path.contains("..") && f.isFile() ? f : null;
    }

    /** Looks for a newer version and downloads it. Slow: not for the main thread. Returns LATEST, READY or NEEDS_APK. */
    int check(URL url) throws IOException {
        URLConnection c = url.openConnection();
        c.setConnectTimeout(10_000);
        c.setReadTimeout(20_000);
        c.setUseCaches(false);
        try (DataInputStream in = new DataInputStream(c.getInputStream())) {
            byte[] signature = new byte[in.readUnsignedShort()];
            in.readFully(signature);
            byte[] head = new byte[12];
            in.readFully(head);
            long version = ByteBuffer.wrap(head).getLong();
            if (version <= Math.max(version(), number(new File(next, VERSION))) || version == number(bad)) return ready() ? READY : LATEST;
            if (ByteBuffer.wrap(head, 8, 4).getInt() > level) return NEEDS_APK;
            byte[] zip = readAll(in);
            Signature s = Signature.getInstance("SHA256withRSA");
            s.initVerify(key);
            s.update(head);
            s.update(zip);
            if (!s.verify(signature)) throw new IOException("the update isn't signed with this app's key");
            unpack(zip, version);
            return READY;
        } catch (GeneralSecurityException e) {
            throw new IOException(e);
        }
    }

    private synchronized void unpack(byte[] zip, long version) throws IOException {
        delete(unpacking);
        try (ZipInputStream in = new ZipInputStream(new ByteArrayInputStream(zip))) {
            for (ZipEntry e; (e = in.getNextEntry()) != null; ) {
                if (e.isDirectory() || e.getName().contains("..")) continue;
                File f = new File(unpacking, e.getName());
                f.getParentFile().mkdirs();
                Files.copy(in, f.toPath());
            }
        }
        if (!new File(unpacking, "index.html").isFile()) throw new IOException("the update has no index.html");
        write(new File(unpacking, UNPROVEN), 0);
        write(new File(unpacking, VERSION), version);
        delete(next);
        if (!unpacking.renameTo(next)) throw new IOException("can't store the update");
    }

    private static byte[] readAll(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] part = new byte[65536];
        for (int n; (n = in.read(part)) > 0; ) {
            out.write(part, 0, n);
            if (out.size() > MAX_BYTES) throw new IOException("the update is too big");
        }
        return out.toByteArray();
    }

    /** The number in a small file, or 0. */
    private static long number(File f) {
        try {
            return Long.parseLong(new String(Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8).trim());
        } catch (IOException | NumberFormatException e) {
            return 0;
        }
    }

    private static void write(File f, long n) throws IOException {
        Files.write(f.toPath(), Long.toString(n).getBytes(StandardCharsets.UTF_8));
    }

    private static void delete(File f) {
        File[] inside = f.listFiles();
        if (inside != null) for (File x : inside) delete(x);
        f.delete();
    }
}
