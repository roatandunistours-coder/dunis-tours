# Payment logos: official sources (Dec 3, 2026)

The official PNG files are embedded byte-for-byte (base64) inside the `.svg` files here, so nothing about the artwork is altered (no recolor, crop, or edit). The `.svg` wrapper only exists because the PR tooling can send text files, not binaries. Only displayed size is set in CSS. To use the raw PNGs instead, drop the unmodified files from the zips below into this folder and point the two `<img>` tags at them.

The SHA-256 below is of the original PNG (before base64 embedding).

| File | Official source | Downloaded file | SHA-256 |
| --- | --- | --- | --- |
| `paypal-logo-black.svg` (wraps the PNG) | PayPal Newsroom, Media Resources > Logos > "PayPal Primary Logo Black": https://newsroom.paypal-corp.com/media-resources (zip: https://newsroom.paypal-corp.com/download/PayPal-Logo-Black-2024.zip) | `Logo - Black/PayPal-Logo-Black-RGB.png` | `181ce9ae4fa6205a2875c17007f0b9dcc146dcd52ea21911037c5b1d74482f99` |
| `venmo-logo-blue.svg` (wraps the PNG) | Venmo brand page "Download brand kit": https://venmo.com/about/brand (zip: https://assets.ctfassets.net/gkyt4bl1j2fs/4ISc4O1Qcp1WJOrLiFci9O/f4e6c7495cd1018024c62cc804e6aca1/Venmo_Logos_and_Guidelines.zip) | `Venmo Logos and Guidelines/Venmo_Logo_Blue.png` | `8cc907ce4c281d36a37421b92b8ddd6e8bf407d3a3f6d93c147ce9ee2ca203e6` |

Rules followed
- Venmo (brand page and Venmo_Logo__Guidelines.pdf in the brand kit): wordmark used as supplied, in Venmo Blue (#008CFF) on a white card (light background); not altered, rotated, recolored or shadowed; never inline in a sentence (plain text "Venmo" in sentences); minimum width 40 px (shown at 78 px on mobile, 112 px on desktop); clear space at least half the logo height on every side (the card padding is more than that).
- PayPal (newsroom logo kit): primary logo supplied in black, used on a white card; not stretched, recolored, restacked or edited; not used inside a line of text (plain text "PayPal" in sentences); generous clear space.
- Zelle: plain text only, no logo (a Zelle logo needs a written license from Early Warning Services).
