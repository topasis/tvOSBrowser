# native-video — delta for 06-native-video-range-fix

## ADDED Requirements

### Requirement: Byte-range responses
For a data request at offset `o` with length `n`:
- If the response is `206`, the loader SHALL return the body as received, truncated to `n`.
- If the response is `200`, it SHALL return the body from `o`, truncated to `n`.

The content length reported to AVFoundation SHALL be the total from `Content-Range` on a
`206`, and `expectedContentLength` on a `200`.

#### Scenario: Partial response
- **WHEN** a request at offset 1000, length 1000, gets a `206` with `Content-Range: bytes 1000-1999/50000` and 1000 bytes
- **THEN** the loader returns those 1000 bytes, and the content length is 50000

#### Scenario: Server ignores Range
- **WHEN** a request at offset 1000, length 1000, gets a `200` with a 50000-byte body
- **THEN** the loader returns bytes 1000–1999 of the body

## MODIFIED Requirements

### Requirement: Header and cookie forwarding
When there are headers or cookies to forward, the asset SHALL be created with the HTTP
header fields, user agent and cookies options. The resource loader SHALL:
- rewrite `http`/`https` to `browserhttp`/`browserhttps`,
- add the forwarded headers (dropping `Origin` for `googlevideo.com`),
- add matching cookies and a `Range` header,
- fetch each request with an `ASSET_LOADER_REQUEST_TIMEOUT`.

HLS playlists, detected by content type or `#EXTM3U` in the first `HLS_SNIFF_BYTES`,
SHALL have their URIs rewritten to the proxy schemes.

#### Scenario: Playlist rewrite
- **WHEN** a playlist line is `https://cdn.example/seg1.ts`
- **THEN** the returned line is `browserhttps://cdn.example/seg1.ts`
