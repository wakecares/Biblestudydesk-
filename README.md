# Bible Study Desk

A personal Bible study page: the Berean Standard Bible and King James Version with tap-a-word Hebrew and Greek,
historical context, commentaries (Henry, Calvin, Poole, Trapp, Gill, the Geneva notes, the Church Fathers, Spurgeon),
connections (quotations, parallels, Nave's topics, the Treasury of Scripture Knowledge) and grammar search.

Other versions (NIV, NLT, NASB and more) are read live from API.Bible with the reader's own key, which is kept only
in that reader's browser. No copyrighted translation text is stored in this repository.

Open data: BSB (public domain), KJV, Strong's, STEPBible (CC BY 4.0), MACULA, OpenBible/CrossReferences.org (CC BY 4.0),
Nave's Topical Bible, and public-domain commentaries.

Bible dictionary (`data/dict`): adapted from Tyndale Open Bible Dictionary. The original work by Tyndale House Publishers
is available for free at http://www.tyndaleopenresources.com. © 2023 Tyndale House Publishers, licensed under
CC BY-SA 4.0 (http://creativecommons.org/licenses/by-sa/4.0/). Changes: split into small files, converted to simple HTML,
links turned into desk links, and pictures, maps and charts left out. This adapted data is shared under the same licence.

Edersheim (`data/eders`): Alfred Edersheim's Life and Times of Jesus the Messiah, Bible History: Old Testament, The Temple,
Sketches of Jewish Social Life, and Prophecy and History (public domain).

Notes, highlights and reading-plan progress are kept in the reader's browser. If the reader turns on sync, they are
locked (AES-GCM) with the reader's sync code before being stored through the reader's own relay (`esv-relay/`).
