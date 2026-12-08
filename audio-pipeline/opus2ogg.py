"""Wrap length-prefixed raw Opus packets (from the browser's WebCodecs encoder) into an Ogg Opus file."""
import struct, sys

def _crc_table():
    t = []
    for i in range(256):
        r = i << 24
        for _ in range(8):
            r = ((r << 1) ^ 0x04C11DB7) if r & 0x80000000 else (r << 1)
        t.append(r & 0xFFFFFFFF)
    return t
_T = _crc_table()

def _crc(data):
    c = 0
    for b in data:
        c = ((c << 8) ^ _T[((c >> 24) ^ b) & 0xFF]) & 0xFFFFFFFF
    return c

def _page(payloads, granule, serial, seq, flags):
    segs = []
    for p in payloads:
        n = len(p)
        segs += [255] * (n // 255) + [n % 255]
    hdr = struct.pack('<4sBBqIIIB', b'OggS', 0, flags, granule, serial, seq, 0, len(segs)) + bytes(segs)
    page = bytearray(hdr + b''.join(payloads))
    struct.pack_into('<I', page, 22, _crc(page))
    return bytes(page)

def packets_from_framed(raw):
    out, i = [], 0
    while i + 2 <= len(raw):
        n = (raw[i] << 8) | raw[i + 1]; i += 2
        out.append(raw[i:i + n]); i += n
    return out

def write_ogg(packets, path, pre_skip=312, frame=960):
    serial = 0x454D4E55
    head = b'OpusHead' + struct.pack('<BBHIhB', 1, 1, pre_skip, 48000, 0, 0)
    tags = b'OpusTags' + struct.pack('<I', 5) + b'emanu' + struct.pack('<I', 0)
    pages = [_page([head], 0, serial, 0, 2), _page([tags], 0, serial, 1, 0)]
    seq, gran, buf = 2, 0, []
    for k, p in enumerate(packets):
        buf.append(p); gran += frame
        if len(buf) == 40 or k == len(packets) - 1:
            pages.append(_page(buf, gran, serial, seq, 4 if k == len(packets) - 1 else 0)); seq += 1; buf = []
    open(path, 'wb').write(b''.join(pages))

if __name__ == '__main__':
    import base64
    raw = base64.b64decode(open(sys.argv[1]).read().strip())
    write_ogg(packets_from_framed(raw), sys.argv[2])
