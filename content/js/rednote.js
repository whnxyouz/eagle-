const _0x4f8709 = _0x5a42;
(function (_0x36ed87, _0x12bb31) {
  const _0x370212 = _0x5a42,
    _0x4c66f4 = _0x36ed87();
  while (!![]) {
    try {
      const _0x41b2dc =
        (-parseInt(_0x370212(0x2c8)) / 0x1) *
          (-parseInt(_0x370212(0x279)) / 0x2) +
        -parseInt(_0x370212(0x2de)) / 0x3 +
        (parseInt(_0x370212(0x28b)) / 0x4) *
          (parseInt(_0x370212(0x23c)) / 0x5) +
        (parseInt(_0x370212(0x2e0)) / 0x6) *
          (parseInt(_0x370212(0x1d4)) / 0x7) +
        -parseInt(_0x370212(0x2aa)) / 0x8 +
        -parseInt(_0x370212(0x193)) / 0x9 +
        parseInt(_0x370212(0x1f8)) / 0xa;
      if (_0x41b2dc === _0x12bb31) break;
      else _0x4c66f4["push"](_0x4c66f4["shift"]());
    } catch (_0x360c1e) {
      _0x4c66f4["push"](_0x4c66f4["shift"]());
    }
  }
})(_0x2594, 0x3003e);
let currentDownloadMode = _0x4f8709(0x252),
  eagleFolders = [],
  eagleAuthorTag = ![],
  eagleCreateFolder = ![],
  feishuLinks = [],
  feishuDefaultLink = "",
  feishuAppId = "",
  feishuAppSecret = "",
  feishuSyncMedia = ![],
  tokenData = null;
(getClientId(),
  chrome[_0x4f8709(0x1ff)][_0x4f8709(0x252)][_0x4f8709(0x208)](
    {
      showLocalBtn: !![],
      showEagleBtn: ![],
      showEagleBtn: ![],
      eagleFolders: [],
      eagleAuthorTag: ![],
      eagleCreateFolder: ![],
      showFeishuBtn: ![],
      feishuLinks: [],
      feishuDefaultLink: "",
      feishuLink: "",
      feishuAppId: "",
      feishuAppSecret: "",
      feishuSyncMedia: ![],
    },
    (_0x216126) => {
      const _0x5e30ad = _0x4f8709;
      if (_0x216126[_0x5e30ad(0x201)]) {
      }
      ((eagleFolders = _0x216126["eagleFolders"]),
        (eagleAuthorTag = _0x216126[_0x5e30ad(0x1b1)]),
        (eagleCreateFolder = _0x216126[_0x5e30ad(0x203)]),
        (feishuLinks = _0x216126["feishuLinks"]),
        (feishuDefaultLink = _0x216126[_0x5e30ad(0x272)]),
        (feishuAppId = _0x216126[_0x5e30ad(0x1e7)]),
        (feishuAppSecret = _0x216126["feishuAppSecret"]),
        (feishuSyncMedia = _0x216126["feishuSyncMedia"]));
      if (_0x216126["feishuLink"] && feishuLinks["length"] === 0x0)
        feishuLinks = [
          {
            name: _0x5e30ad(0x22a),
            link: _0x216126[_0x5e30ad(0x288)],
            selected: !![],
          },
        ];
      else
        feishuDefaultLink &&
          feishuLinks["length"] > 0x0 &&
          !feishuLinks[_0x5e30ad(0x22f)](
            (_0xb664c9) => _0xb664c9[_0x5e30ad(0x29e)],
          ) &&
          feishuLinks[_0x5e30ad(0x2b8)]((_0x422f2a) => {
            const _0x3b68cc = _0x5e30ad;
            _0x422f2a[_0x3b68cc(0x216)] === feishuDefaultLink &&
              (_0x422f2a[_0x3b68cc(0x29e)] = !![]);
          });
      (injectModal(), injectButton(_0x216126));
    },
  ),
  chrome[_0x4f8709(0x1ff)][_0x4f8709(0x1c6)][_0x4f8709(0x26e)](
    (_0x1005fd, _0x14a4a5) => {
      const _0x29e24f = _0x4f8709;
      console[_0x29e24f(0x1b6)]("Storage\x20changed:", _0x1005fd, _0x14a4a5);
      if (_0x14a4a5 === _0x29e24f(0x252)) {
        if (
          _0x1005fd[_0x29e24f(0x204)] ||
          _0x1005fd[_0x29e24f(0x249)] ||
          _0x1005fd[_0x29e24f(0x28e)] ||
          _0x1005fd[_0x29e24f(0x27e)] ||
          _0x1005fd["feishuLinks"]
        ) {
          if (_0x1005fd[_0x29e24f(0x27e)])
            eagleFolders = _0x1005fd[_0x29e24f(0x27e)]["newValue"];
          if (_0x1005fd[_0x29e24f(0x26d)])
            feishuLinks = _0x1005fd[_0x29e24f(0x26d)][_0x29e24f(0x1f6)];
          chrome[_0x29e24f(0x1ff)][_0x29e24f(0x252)][_0x29e24f(0x208)](
            { showLocalBtn: !![], showEagleBtn: ![], showFeishuBtn: ![] },
            (_0x2ca2e6) => {
              const _0x2c6627 = _0x29e24f,
                _0x172c5b = document[_0x2c6627(0x20e)](_0x2c6627(0x1ad));
              if (_0x172c5b) _0x172c5b[_0x2c6627(0x1dc)]();
              injectButton(_0x2ca2e6);
            },
          );
        }
        (_0x1005fd[_0x29e24f(0x1e7)] &&
          ((feishuAppId = _0x1005fd[_0x29e24f(0x1e7)][_0x29e24f(0x1f6)]),
          (tokenData = null)),
          _0x1005fd[_0x29e24f(0x1d0)] &&
            ((feishuAppSecret = _0x1005fd[_0x29e24f(0x1d0)][_0x29e24f(0x1f6)]),
            (tokenData = null)),
          _0x1005fd[_0x29e24f(0x272)] &&
            (feishuDefaultLink = _0x1005fd["feishuDefaultLink"]["newValue"]),
          _0x1005fd["feishuSyncMedia"] &&
            (feishuSyncMedia = _0x1005fd[_0x29e24f(0x2b7)]["newValue"]),
          _0x1005fd[_0x29e24f(0x1b1)] &&
            (eagleAuthorTag = _0x1005fd["eagleAuthorTag"]["newValue"]),
          _0x1005fd["eagleCreateFolder"] &&
            (eagleCreateFolder = _0x1005fd["eagleCreateFolder"]["newValue"]));
      }
    },
  ));
function getButtonText() {
  const _0xf59bf3 = _0x4f8709;
  return currentDownloadMode === _0xf59bf3(0x257) ? "导入Eagle" : "下载";
}
function updateButtonText() {
  const _0x325e9e = _0x4f8709,
    _0x1dad2a = document[_0x325e9e(0x20e)](_0x325e9e(0x1f7));
  _0x1dad2a && (_0x1dad2a[_0x325e9e(0x21b)] = getButtonText());
}
function createLocalButton() {
  const _0x1ece0d = _0x4f8709,
    _0x19ea61 = createBaseButton();
  _0x19ea61[_0x1ece0d(0x2ae)] = _0x1ece0d(0x247);
  const _0x134240 = document[_0x1ece0d(0x2a0)](_0x1ece0d(0x2ca));
  return (
    (_0x134240[_0x1ece0d(0x2ae)] = _0x1ece0d(0x1ea)),
    (_0x134240[_0x1ece0d(0x24a)][_0x1ece0d(0x1ec)] = _0x1ece0d(0x2d2)),
    (_0x134240[_0x1ece0d(0x24a)][_0x1ece0d(0x250)] = _0x1ece0d(0x26b)),
    (_0x134240[_0x1ece0d(0x278)] =
      _0x1ece0d(0x2a6) +
      chrome[_0x1ece0d(0x2c3)][_0x1ece0d(0x293)]("icons/download_white.png") +
      _0x1ece0d(0x280)),
    (_0x134240["onclick"] = (_0x4aa1ce) =>
      handleDownload(_0x4aa1ce, null, _0x1ece0d(0x252))),
    _0x19ea61["appendChild"](_0x134240),
    _0x19ea61
  );
}
function createEagleButton() {
  const _0x49034d = _0x4f8709,
    _0x40ce06 = createBaseButton();
  _0x40ce06["className"] = "xhs-eagle-btn";
  const _0x13f72a = document[_0x49034d(0x2a0)](_0x49034d(0x2ca));
  ((_0x13f72a[_0x49034d(0x2ae)] = "main-btn"),
    (_0x13f72a[_0x49034d(0x24a)][_0x49034d(0x1ec)] = _0x49034d(0x2d2)),
    (_0x13f72a[_0x49034d(0x24a)][_0x49034d(0x250)] = _0x49034d(0x26b)),
    (_0x13f72a[_0x49034d(0x24a)][_0x49034d(0x1ca)] =
      eagleFolders[_0x49034d(0x1f1)] >= 0x2 ? "4px" : "0"),
    (_0x13f72a[_0x49034d(0x278)] =
      _0x49034d(0x2a6) +
      chrome[_0x49034d(0x2c3)][_0x49034d(0x293)](_0x49034d(0x2db)) +
      _0x49034d(0x1a0)),
    (_0x13f72a["onclick"] = (_0x16da7e) =>
      handleDownload(_0x16da7e, null, "eagle")),
    _0x40ce06["appendChild"](_0x13f72a));
  if (eagleFolders["length"] >= 0x2) {
    const _0x46ce05 = document[_0x49034d(0x2a0)]("div");
    ((_0x46ce05[_0x49034d(0x2ae)] = _0x49034d(0x28f)),
      (_0x46ce05[_0x49034d(0x24a)][_0x49034d(0x1ec)] = _0x49034d(0x2d2)),
      (_0x46ce05["style"][_0x49034d(0x250)] = "center"),
      (_0x46ce05[_0x49034d(0x24a)]["justifyContent"] = _0x49034d(0x26b)),
      (_0x46ce05[_0x49034d(0x24a)][_0x49034d(0x1d1)] = _0x49034d(0x1e6)),
      (_0x46ce05[_0x49034d(0x24a)][_0x49034d(0x2b4)] = _0x49034d(0x1cf)),
      (_0x46ce05[_0x49034d(0x24a)][_0x49034d(0x2a2)] = _0x49034d(0x222)),
      (_0x46ce05[_0x49034d(0x278)] = _0x49034d(0x1c1)),
      (_0x46ce05[_0x49034d(0x2c2)] = (_0x4f35b0) => {
        const _0x4f5993 = _0x49034d;
        (_0x4f35b0[_0x4f5993(0x25c)](), toggleDropdown(_0x40ce06));
      }),
      _0x40ce06[_0x49034d(0x245)](_0x46ce05));
  }
  return _0x40ce06;
}
function createFsButton() {
  const _0x157291 = _0x4f8709,
    _0xde711d = createBaseButton();
  _0xde711d[_0x157291(0x2ae)] = _0x157291(0x1a8);
  const _0x180312 = document[_0x157291(0x2a0)](_0x157291(0x2ca));
  ((_0x180312[_0x157291(0x2ae)] = _0x157291(0x1ea)),
    (_0x180312["id"] = "fs-btn"),
    (_0x180312[_0x157291(0x24a)][_0x157291(0x1ec)] = _0x157291(0x2d2)),
    (_0x180312[_0x157291(0x24a)][_0x157291(0x250)] = _0x157291(0x26b)),
    (_0x180312[_0x157291(0x24a)]["paddingRight"] =
      feishuLinks[_0x157291(0x1f1)] >= 0x2 ? "4px" : "0"),
    (_0x180312[_0x157291(0x278)] =
      _0x157291(0x2a6) +
      chrome["runtime"][_0x157291(0x293)](_0x157291(0x2bf)) +
      "\x22\x20style=\x22width:\x2018px;\x20height:\x2018px;\x20margin-right:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20<span\x20style=\x22font-size:\x2012px;\x20font-weight:\x20500;\x22>导入飞书</span>\x0a\x20\x20\x20\x20"),
    (_0x180312["onclick"] = (_0x1a3989) => handleUploadFs(_0x1a3989)),
    _0xde711d[_0x157291(0x245)](_0x180312));
  if (feishuLinks[_0x157291(0x1f1)] >= 0x2) {
    const _0x4afb1c = document[_0x157291(0x2a0)](_0x157291(0x2ca));
    ((_0x4afb1c["className"] = _0x157291(0x28f)),
      (_0x4afb1c[_0x157291(0x24a)][_0x157291(0x1ec)] = _0x157291(0x2d2)),
      (_0x4afb1c[_0x157291(0x24a)][_0x157291(0x250)] = _0x157291(0x26b)),
      (_0x4afb1c["style"][_0x157291(0x2cc)] = _0x157291(0x26b)),
      (_0x4afb1c[_0x157291(0x24a)]["padding"] = _0x157291(0x1e6)),
      (_0x4afb1c[_0x157291(0x24a)][_0x157291(0x2b4)] = _0x157291(0x1cf)),
      (_0x4afb1c[_0x157291(0x24a)][_0x157291(0x2a2)] = _0x157291(0x222)),
      (_0x4afb1c["innerHTML"] = _0x157291(0x1c1)),
      (_0x4afb1c[_0x157291(0x2c2)] = (_0x81dbb8) => {
        const _0x22040b = _0x157291;
        (_0x81dbb8[_0x22040b(0x25c)](), toggleFsDropdown(_0xde711d));
      }),
      _0xde711d[_0x157291(0x245)](_0x4afb1c));
  }
  return _0xde711d;
}
function createBaseButton() {
  const _0x501757 = _0x4f8709,
    _0x1b445e = document["createElement"](_0x501757(0x2ca));
  return (
    (_0x1b445e[_0x501757(0x2ae)] = "xhs-download-btn"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x1ec)] = _0x501757(0x2d2)),
    (_0x1b445e[_0x501757(0x24a)]["alignItems"] = _0x501757(0x26b)),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x1b4)] = _0x501757(0x268)),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x195)] = "pointer"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x1fe)] = _0x501757(0x21e)),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x1d1)] = "4px\x208px"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x1e1)] = _0x501757(0x26b)),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x26a)] = _0x501757(0x1fd)),
    (_0x1b445e["style"][_0x501757(0x20f)] = _0x501757(0x23b)),
    (_0x1b445e["style"]["lineHeight"] = "16px"),
    (_0x1b445e[_0x501757(0x24a)]["borderRadius"] = "12px"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x214)] = _0x501757(0x26f)),
    (_0x1b445e[_0x501757(0x24a)]["background"] = "rgba(0,\x200,\x200,\x200.4)"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x29c)] = _0x501757(0x1a1)),
    (_0x1b445e["style"]["webkitBackdropFilter"] = _0x501757(0x1a1)),
    (_0x1b445e[_0x501757(0x24a)]["transition"] = "all\x200.3s"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x19d)] = "1"),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x1b4)] = _0x501757(0x268)),
    (_0x1b445e[_0x501757(0x24a)][_0x501757(0x195)] = "pointer"),
    (_0x1b445e["style"]["userSelect"] = _0x501757(0x1f5)),
    (_0x1b445e["onmouseover"] = () => {
      const _0x413b87 = _0x501757;
      _0x1b445e[_0x413b87(0x24a)][_0x413b87(0x1a3)] = _0x413b87(0x2c6);
    }),
    (_0x1b445e[_0x501757(0x242)] = () => {
      const _0x22f785 = _0x501757;
      _0x1b445e[_0x22f785(0x24a)][_0x22f785(0x1a3)] = _0x22f785(0x1f2);
    }),
    _0x1b445e
  );
}
function toggleDropdown(_0x5f0143) {
  const _0x5d69d0 = _0x4f8709;
  let _0x292d4b = _0x5f0143[_0x5d69d0(0x20e)](".folder-dropdown");
  if (_0x292d4b) {
    _0x292d4b[_0x5d69d0(0x1dc)]();
    return;
  }
  if (eagleFolders["length"] === 0x0) {
    showErr(_0x5d69d0(0x1b7));
    return;
  }
  ((_0x292d4b = document[_0x5d69d0(0x2a0)](_0x5d69d0(0x2ca))),
    (_0x292d4b[_0x5d69d0(0x2ae)] = _0x5d69d0(0x227)),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x1fe)] = _0x5d69d0(0x253)),
    (_0x292d4b["style"][_0x5d69d0(0x28c)] = _0x5d69d0(0x277)),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x1d6)] = "0"),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x1c9)] = _0x5d69d0(0x222)),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x1a3)] = _0x5d69d0(0x25a)),
    (_0x292d4b[_0x5d69d0(0x24a)]["backdropFilter"] = _0x5d69d0(0x1aa)),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x23a)] = _0x5d69d0(0x223)),
    (_0x292d4b["style"][_0x5d69d0(0x1d1)] = _0x5d69d0(0x2ba)),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x1cd)] = _0x5d69d0(0x20c)),
    (_0x292d4b["style"]["zIndex"] = _0x5d69d0(0x1fc)),
    (_0x292d4b[_0x5d69d0(0x24a)][_0x5d69d0(0x1e8)] = _0x5d69d0(0x19b)));
  const _0x3f46c0 = ["", ...eagleFolders];
  (_0x3f46c0[_0x5d69d0(0x2b8)]((_0x26a388) => {
    const _0x4fe5b6 = _0x5d69d0,
      _0x5ae7a2 = document[_0x4fe5b6(0x2a0)]("div");
    ((_0x5ae7a2[_0x4fe5b6(0x21b)] = _0x26a388 === "" ? "默认" : _0x26a388),
      (_0x5ae7a2["style"][_0x4fe5b6(0x1d1)] = "6px\x2012px"),
      (_0x5ae7a2["style"][_0x4fe5b6(0x20f)] = _0x4fe5b6(0x23b)),
      (_0x5ae7a2[_0x4fe5b6(0x24a)][_0x4fe5b6(0x214)] = "#fff"),
      (_0x5ae7a2[_0x4fe5b6(0x24a)][_0x4fe5b6(0x195)] = "pointer"),
      (_0x5ae7a2["style"][_0x4fe5b6(0x190)] = _0x4fe5b6(0x217)),
      (_0x5ae7a2[_0x4fe5b6(0x24a)][_0x4fe5b6(0x1d7)] = _0x4fe5b6(0x2c7)),
      (_0x5ae7a2[_0x4fe5b6(0x284)] = () =>
        (_0x5ae7a2[_0x4fe5b6(0x24a)][_0x4fe5b6(0x1a3)] =
          "rgba(255,255,255,0.2)")),
      (_0x5ae7a2[_0x4fe5b6(0x242)] = () =>
        (_0x5ae7a2["style"][_0x4fe5b6(0x1a3)] = "transparent")),
      (_0x5ae7a2["onclick"] = (_0x1701b4) => {
        const _0x4bbc98 = _0x4fe5b6;
        (_0x1701b4[_0x4bbc98(0x25c)](),
          handleDownload(_0x1701b4, _0x26a388, "eagle"),
          _0x292d4b["remove"]());
      }),
      _0x292d4b[_0x4fe5b6(0x245)](_0x5ae7a2));
  }),
    _0x5f0143[_0x5d69d0(0x245)](_0x292d4b));
  const _0x5b3fc1 = (_0x126f1e) => {
    const _0x5d48f3 = _0x5d69d0;
    !_0x5f0143[_0x5d48f3(0x1a7)](_0x126f1e[_0x5d48f3(0x240)]) &&
      (_0x292d4b[_0x5d48f3(0x1dc)](),
      document["removeEventListener"](_0x5d48f3(0x260), _0x5b3fc1));
  };
  setTimeout(
    () => document["addEventListener"](_0x5d69d0(0x260), _0x5b3fc1),
    0x0,
  );
}
function toggleFsDropdown(_0x3b4481) {
  const _0x296b2b = _0x4f8709;
  let _0x553586 = _0x3b4481["querySelector"](_0x296b2b(0x232));
  if (_0x553586) {
    _0x553586[_0x296b2b(0x1dc)]();
    return;
  }
  if (feishuLinks["length"] === 0x0) {
    showErr(_0x296b2b(0x1ae));
    return;
  }
  ((_0x553586 = document["createElement"](_0x296b2b(0x2ca))),
    (_0x553586[_0x296b2b(0x2ae)] = _0x296b2b(0x1a2)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x1fe)] = _0x296b2b(0x253)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x28c)] = _0x296b2b(0x277)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x1d6)] = "0"),
    (_0x553586["style"][_0x296b2b(0x1c9)] = "4px"),
    (_0x553586["style"]["background"] = _0x296b2b(0x25a)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x29c)] = _0x296b2b(0x1aa)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x23a)] = _0x296b2b(0x223)),
    (_0x553586["style"][_0x296b2b(0x1d1)] = _0x296b2b(0x2ba)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x1cd)] = _0x296b2b(0x20c)),
    (_0x553586[_0x296b2b(0x24a)][_0x296b2b(0x1b4)] = _0x296b2b(0x1fc)),
    (_0x553586[_0x296b2b(0x24a)]["boxShadow"] = _0x296b2b(0x19b)),
    feishuLinks[_0x296b2b(0x2b8)]((_0x178c4c) => {
      const _0x22b156 = _0x296b2b,
        _0x31151e = document["createElement"](_0x22b156(0x2ca));
      ((_0x31151e[_0x22b156(0x21b)] = _0x178c4c[_0x22b156(0x19e)]),
        (_0x31151e[_0x22b156(0x24a)][_0x22b156(0x1d1)] = "6px\x2012px"),
        (_0x31151e["style"][_0x22b156(0x20f)] = "12px"),
        (_0x31151e[_0x22b156(0x24a)][_0x22b156(0x214)] = _0x22b156(0x1be)),
        (_0x31151e[_0x22b156(0x24a)][_0x22b156(0x195)] = _0x22b156(0x270)),
        (_0x31151e[_0x22b156(0x24a)][_0x22b156(0x190)] = _0x22b156(0x217)),
        (_0x31151e["style"][_0x22b156(0x1d7)] = _0x22b156(0x2c7)),
        (_0x31151e["onmouseover"] = () =>
          (_0x31151e["style"][_0x22b156(0x1a3)] = "rgba(255,255,255,0.2)")),
        (_0x31151e[_0x22b156(0x242)] = () =>
          (_0x31151e[_0x22b156(0x24a)][_0x22b156(0x1a3)] = _0x22b156(0x262))),
        (_0x31151e[_0x22b156(0x2c2)] = (_0x150cb8) => {
          const _0xe8d0c0 = _0x22b156;
          (_0x150cb8[_0xe8d0c0(0x25c)](),
            handleUploadFs(_0x150cb8, _0x178c4c[_0xe8d0c0(0x216)]),
            _0x553586[_0xe8d0c0(0x1dc)]());
        }),
        _0x553586["appendChild"](_0x31151e));
    }),
    _0x3b4481[_0x296b2b(0x245)](_0x553586));
  const _0x3337d4 = (_0x5dd7a1) => {
    const _0xca4e4 = _0x296b2b;
    !_0x3b4481["contains"](_0x5dd7a1[_0xca4e4(0x240)]) &&
      (_0x553586[_0xca4e4(0x1dc)](),
      document["removeEventListener"](_0xca4e4(0x260), _0x3337d4));
  };
  setTimeout(
    () => document[_0x296b2b(0x236)](_0x296b2b(0x260), _0x3337d4),
    0x0,
  );
}
async function handleDownload(
  _0xe07a2c,
  _0x385b7f = null,
  _0x334bc4 = _0x4f8709(0x252),
) {
  const _0x381c0b = _0x4f8709;
  (_0xe07a2c[_0x381c0b(0x25c)](), _0xe07a2c["preventDefault"]());
  const _0x5410af = _0xe07a2c[_0x381c0b(0x1b8)],
    _0x5790bb = _0x5410af[_0x381c0b(0x20e)](_0x381c0b(0x21a));
  if (_0x5790bb)
    _0x5790bb["innerText"] =
      _0x334bc4 === _0x381c0b(0x257) ? _0x381c0b(0x27d) : _0x381c0b(0x2ad);
  if (_0x5410af)
    _0x5410af[_0x381c0b(0x24a)][_0x381c0b(0x195)] = _0x381c0b(0x2ab);
  const _0x3248d3 = (_0x475a07 = !![]) => {
    const _0x298beb = _0x381c0b;
    (_0x5790bb &&
      (_0x5790bb[_0x298beb(0x21b)] = _0x475a07
        ? _0x334bc4 === "eagle"
          ? "导入成功"
          : _0x298beb(0x1ef)
        : "失败"),
      setTimeout(() => {
        const _0x224706 = _0x298beb;
        if (_0x5790bb)
          _0x5790bb[_0x224706(0x21b)] =
            _0x334bc4 === _0x224706(0x257) ? _0x224706(0x2b6) : "下载";
        if (_0x5410af)
          _0x5410af[_0x224706(0x24a)][_0x224706(0x195)] = _0x224706(0x270);
      }, 0x7d0));
  };
  console[_0x381c0b(0x1b6)](_0x381c0b(0x2d4) + (_0x385b7f || _0x381c0b(0x261)));
  if (_0x334bc4 === _0x381c0b(0x257)) {
    const _0x4e7d34 = await new Promise((_0x28e66e) => {
      const _0x83b8d3 = _0x381c0b;
      chrome[_0x83b8d3(0x1ff)][_0x83b8d3(0x252)][_0x83b8d3(0x208)](
        { eagleToken: "" },
        _0x28e66e,
      );
    });
    if (!_0x4e7d34[_0x381c0b(0x22c)]) {
      showErr(_0x381c0b(0x1ce));
      if (_0x5790bb) _0x5790bb[_0x381c0b(0x21b)] = _0x381c0b(0x1d9);
      if (_0x5410af)
        _0x5410af[_0x381c0b(0x24a)][_0x381c0b(0x195)] = _0x381c0b(0x270);
      return;
    }
  }
  let _0x5a0667 = await getMediaUrls();
  if (_0x5a0667[_0x381c0b(0x1f1)] === 0x0) {
    (showErr(
      "未找到可下载的图片或视频\x20/\x20No\x20images\x20or\x20videos\x20found.",
    ),
      _0x3248d3(![]));
    return;
  }
  let _0x33affa =
    _0x5410af[_0x381c0b(0x2ce)](_0x381c0b(0x196)) ||
    _0x5410af[_0x381c0b(0x2ce)](_0x381c0b(0x2b2)) ||
    _0x5410af[_0x381c0b(0x2ce)](_0x381c0b(0x1c2)) ||
    document;
  const _0x545b3b = _0x33affa[_0x381c0b(0x20e)](
      ".title,\x20.note-content\x20.title,\x20#detail-title",
    ),
    _0x293822 = _0x33affa[_0x381c0b(0x20e)](_0x381c0b(0x1af));
  let _0x5950aa = _0x293822 ? _0x293822["innerText"][_0x381c0b(0x213)]() : "";
  const _0x54e80e = [];
  if (_0x5950aa) {
    const _0x158c8c = _0x5950aa["match"](/#[^\s#]+/g);
    _0x158c8c &&
      _0x158c8c[_0x381c0b(0x2b8)]((_0x24f7af) =>
        _0x54e80e["push"](_0x24f7af["replace"]("#", "")),
      );
  }
  const _0x5cfd4d = _0x33affa[_0x381c0b(0x20e)](
    ".author-wrapper\x20.username,\x20.name-detail,\x20.user-name",
  );
  let _0x474943 = "";
  _0x5cfd4d &&
    ((_0x474943 = _0x5cfd4d[_0x381c0b(0x21b)][_0x381c0b(0x213)]()),
    _0x474943 &&
      eagleAuthorTag &&
      _0x54e80e[_0x381c0b(0x2a7)]("@" + _0x474943));
  let _0x10ca63 = getNoteContent(),
    _0x4a5363 =
      _0x10ca63["fields"][_0x381c0b(0x1fb)][_0x381c0b(0x20b)][
        _0x381c0b(0x213)
      ]() +
      "-" +
      _0x10ca63[_0x381c0b(0x1a4)]["作者"];
  chrome["runtime"][_0x381c0b(0x1e4)](
    {
      action: _0x381c0b(0x2b5),
      images: _0x5a0667,
      folderName: _0x385b7f,
      mode: _0x334bc4,
      importMode: eagleCreateFolder ? _0x381c0b(0x2a5) : "direct",
      metadata: {
        title: _0x4a5363,
        description: _0x5950aa,
        tags: _0x54e80e,
        url: window[_0x381c0b(0x29d)][_0x381c0b(0x235)],
        website: window["location"][_0x381c0b(0x235)],
      },
    },
    (_0x595f40) => {
      _0x3248d3(!![]);
    },
  );
}
async function handleUploadFs(_0x19a299, _0x48a624 = null) {
  const _0xdcc23 = _0x4f8709;
  (_0x19a299["stopPropagation"](), _0x19a299["preventDefault"]());
  const _0x3e0cd8 = _0x19a299[_0xdcc23(0x1b8)];
  if (!_0x3e0cd8) return;
  if (_0x3e0cd8[_0xdcc23(0x24a)][_0xdcc23(0x195)] === _0xdcc23(0x2ab)) {
    console[_0xdcc23(0x1b6)](_0xdcc23(0x1f3));
    return;
  }
  ((_0x3e0cd8[_0xdcc23(0x24a)][_0xdcc23(0x195)] = _0xdcc23(0x2ab)),
    updateFsBtn(_0xdcc23(0x21d)));
  let _0x20d9d4 = feishuLinks["find"](
    (_0x44de74) => _0x44de74[_0xdcc23(0x29e)],
  );
  const _0xce4645 =
    _0x48a624 || (_0x20d9d4 ? _0x20d9d4[_0xdcc23(0x216)] : null);
  try {
    if (!feishuAppId || !feishuAppSecret || !_0xce4645)
      throw new Error(_0xdcc23(0x2c5));
    let _0xb99a0c = await getFeishuToken();
    updateFsBtn(_0xdcc23(0x1d5));
    const _0x16781 = await getAppToken(_0xb99a0c, _0xce4645);
    updateFsBtn("同步中\x207%");
    const _0x4405a3 = new URLSearchParams(_0xce4645[_0xdcc23(0x1eb)]("?")[0x1]),
      _0x3ad937 = _0x4405a3[_0xdcc23(0x208)]("table");
    (await initTableField(_0xb99a0c, _0x16781, _0x3ad937),
      updateFsBtn(_0xdcc23(0x276)));
    const _0x268a99 = getNoteContent();
    (updateFsBtn(_0xdcc23(0x1db)),
      feishuSyncMedia &&
        (_0x268a99[_0xdcc23(0x1a4)][_0xdcc23(0x1bb)] = await getFileToken(
          _0xb99a0c,
          _0x16781,
        )),
      updateFsBtn(_0xdcc23(0x239)),
      await addRecordToFeishu(_0xb99a0c, _0x16781, _0x3ad937, _0x268a99));
  } catch (_0x1b9d24) {
    console[_0xdcc23(0x1b6)](_0xdcc23(0x2d9), _0x1b9d24);
    if (!_0x1b9d24[_0xdcc23(0x1ba)]) {
      (showErr(
        _0x1b9d24 && _0x1b9d24[_0xdcc23(0x2e4)]
          ? _0x1b9d24[_0xdcc23(0x2e4)]
          : _0xdcc23(0x2b3),
      ),
        updateFsBtn(_0xdcc23(0x24d), !![]));
      return;
    }
    if (_0x1b9d24[_0xdcc23(0x1ba)]["code"] === 0x1650b)
      showErr(_0x1b9d24["msg"] + _0xdcc23(0x19f));
    else
      _0x1b9d24[_0xdcc23(0x1ba)][_0xdcc23(0x266)] === 0x5f5c078
        ? showErr(
            _0x1b9d24["msg"] +
              ":\x20应用尚未开通所需的应用身份权限，点击链接申请并开通所示权限即可：https://open.feishu.cn/app/" +
              feishuAppId +
              _0xdcc23(0x26c),
          )
        : showErr(
            _0x1b9d24["msg"] +
              ":\x20" +
              _0x1b9d24["errorDetails"][_0xdcc23(0x243)] +
              _0xdcc23(0x287) +
              _0x1b9d24["errorDetails"][_0xdcc23(0x266)] +
              _0xdcc23(0x1e5) +
              (_0x1b9d24[_0xdcc23(0x1ba)] &&
              _0x1b9d24[_0xdcc23(0x1ba)][_0xdcc23(0x2e3)] &&
              _0x1b9d24[_0xdcc23(0x1ba)][_0xdcc23(0x2e3)]["troubleshooter"]
                ? _0x1b9d24[_0xdcc23(0x1ba)][_0xdcc23(0x2e3)][_0xdcc23(0x1b2)]
                : ""),
          );
    updateFsBtn(_0xdcc23(0x24d), !![]);
    return;
  }
}
function _0x2594() {
  const _0x5eabb8 = [
    "absolute",
    "多维表格字段检查响应:",
    "xhs-btn-wrapper",
    "pop",
    "eagle",
    ".png",
    "field_name",
    "rgba(0,\x200,\x200,\x200.8)",
    "urls",
    "stopPropagation",
    "_115.mp4",
    "多维表格字段添加响应:",
    "block_size",
    "click",
    "Default",
    "transparent",
    "video",
    "xhs-modal-wrapper-overlay",
    "left",
    "code",
    "feishu_api_request",
    "999999",
    "content",
    "fontWeight",
    "center",
    "/auth?q=wiki:node:read,base:field:create,base:field:read,base:record:create,docs:document.media:upload&op_from=openapi&token_type=tenant",
    "feishuLinks",
    "addListener",
    "#ffffff",
    "pointer",
    "data-type",
    "feishuDefaultLink",
    "bitable_file",
    ".note-content\x20#detail-desc\x20.tag",
    "observe",
    "同步中\x2022%",
    "100%",
    "innerHTML",
    "2cnnKke",
    "items",
    "xhs-modal-wrapper-btn-group",
    "_84.mp4",
    "正在导入...",
    "eagleFolders",
    "token",
    "\x22\x20style=\x22width:\x2018px;\x20height:\x2018px;\x20margin-right:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20<span\x20style=\x22font-size:\x2012px;\x20font-weight:\x20500;\x22>下载</span>\x0a\x20\x20\x20\x20",
    "即梦\x20AI",
    ".interact-container\x20.collect-wrapper\x20.count",
    "now",
    "onmouseover",
    "飞书分片上传失败:文件读取失败",
    "node",
    "(code:",
    "feishuLink",
    "/records",
    "img",
    "438136zCegHJ",
    "top",
    "https://open.feishu.cn/open-apis/bitable/v1/apps/",
    "showFeishuBtn",
    "dropdown-arrow",
    "gap",
    "opacity\x200.3s\x20ease",
    "笔记类型",
    "getURL",
    "fixed",
    "评论数",
    "Attachment",
    ",总大小：",
    "tenant_access_token",
    "startsWith",
    "map",
    ".bottom-container\x20.date",
    "backdropFilter",
    "location",
    "selected",
    "\x20videos.\x20Ignoring\x20images\x20to\x20prevent\x20duplicate/poster\x20download.",
    "createElement",
    "同步中\x20",
    "marginLeft",
    "笔记内容",
    "/fields/",
    "folder",
    "\x0a\x20\x20\x20\x20\x20\x20<img\x20src=\x22",
    "push",
    "分片上传完成失败",
    "textContent",
    "1539624qMKHTZ",
    "wait",
    "点赞数（数字）",
    "正在下载...",
    "className",
    "飞书API响应:",
    "getComputedStyle",
    "/fields",
    ".note-container",
    "未知错误",
    "borderLeft",
    "download_images",
    "导入Eagle",
    "feishuSyncMedia",
    "forEach",
    "getClientUniqueId",
    "4px\x200",
    "injectModal",
    "未找到可下载的图片或视频",
    "笔记链接",
    "10000",
    "icons/feishu_white.png",
    "file_token",
    "/tables/",
    "onclick",
    "runtime",
    "Number",
    "请先在插件设置中配置飞书应用ID、密钥和飞书链接",
    "rgba(0,\x200,\x200,\x200.6)",
    "background\x200.2s",
    "155301SlWNqz",
    "ip地址",
    "div",
    "笔记类型（文本）",
    "justifyContent",
    ".live-photo-contain",
    "closest",
    "作者（文本）",
    ".swiper-container,\x20",
    "分片上传完成",
    "flex",
    "clientId",
    "Xiaohongshu\x20Downloader:\x20Download\x20clicked.\x20Folder:\x20",
    "添加数据到飞书表格失败",
    "children",
    "收藏数（数字）",
    "xhs-modal-wrapper-btn-close",
    "catch\x20error:",
    "16px",
    "icons/eagle_white.png",
    "replace",
    "Fetching\x20fresh\x20HTML\x20to\x20extract\x20video\x20URLs...",
    "738480qbKcfi",
    "{\x22drive_route_token\x22:\x22",
    "6WLxXQg",
    "from",
    "profile",
    "error",
    "message",
    "收藏数",
    ".xhs-modal-wrapper-overlay",
    "https://open.feishu.cn/open-apis/drive/v1/medias/upload_all",
    "whiteSpace",
    "slice",
    "\x20Kb,分片大小：",
    "176607VqSwtF",
    "_258.mp4",
    "cursor",
    ".note-detail-mask",
    "toFixed",
    "readAsDataURL",
    "<a\x20href=\x22$1\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20#ff2442;\x22>点此查看</a>",
    "includes",
    "0\x204px\x2012px\x20rgba(0,0,0,0.2)",
    "飞书分片上传失败",
    "opacity",
    "name",
    ":\x20当前应用没有云文档权限。你需通过云文档网页页面右上方\x20「...」\x20->\x20「...\x20更多」\x20->「添加文档应用」\x20入口为应用添加权限。",
    "\x22\x20style=\x22width:\x2018px;\x20height:\x2018px;\x20margin-right:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20<span\x20style=\x22font-size:\x2012px;\x20font-weight:\x20500;\x22>导入Eagle</span>\x0a\x20\x20\x20\x20",
    "blur(4px)",
    "fs-dropdown",
    "background",
    "fields",
    "static",
    "同步中\x20100%",
    "contains",
    "xhs-feishu-btn",
    ".note-content\x20#detail-desc\x20.note-text\x20span",
    "blur(10px)",
    "分片上传预处理失败",
    "source",
    ".xhs-btn-wrapper",
    "请先在插件设置中添加飞书表格链接",
    ".desc,\x20.note-content\x20.desc,\x20#detail-desc",
    "http",
    "eagleAuthorTag",
    "troubleshooter",
    "GET",
    "zIndex",
    "获取客户端唯一标识失败",
    "log",
    "请先在插件设置中添加预设文件夹",
    "currentTarget",
    "indexOf",
    "errorDetails",
    "图片|视频",
    ".mp4",
    "byteLength",
    "#fff",
    "xhs-modal-wrapper-tips",
    "base",
    "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20width=\x2210\x22\x20height=\x2210\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<path\x20d=\x22M6\x209L12\x2015L18\x209\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x223\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</svg>\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    ".note-content",
    "querySelectorAll",
    "\x20Kb",
    "多维表格中已存在以下字段：",
    "onChanged",
    "bitable_image",
    "评论数（数字）",
    "marginTop",
    "paddingRight",
    "_114.mp4",
    "PUT",
    "minWidth",
    "请前往插件配置\x20Eagle\x20Token",
    "1px\x20solid\x20rgba(255,255,255,0.3)",
    "feishuAppSecret",
    "padding",
    "多维表格缺少字段:",
    ".interact-container\x20.like-wrapper\x20.count",
    "697249OCCdvr",
    "同步中\x205%",
    "right",
    "transition",
    "matchAll",
    "配置\x20Token",
    "Bearer\x20",
    "同步中\x2025%",
    "remove",
    "添加多维表格字段失败",
    "filter",
    "join",
    "avatar",
    "textAlign",
    "body",
    "笔记标题（超链接）",
    "sendMessage",
    ")<br>",
    "0\x204px",
    "feishuAppId",
    "boxShadow",
    "<a\x20href=\x22$1\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20#ff2442;\x22>点此开通</a>",
    "main-btn",
    "split",
    "display",
    ".note-content\x20#detail-title",
    "xhs-modal-wrapper-content",
    "下载成功",
    "同步中\x208%",
    "length",
    "rgba(0,\x200,\x200,\x200.4)",
    "按钮已在等待状态",
    "点赞数",
    "none",
    "newValue",
    ".xhs-download-btn\x20.main-btn\x20span",
    "2904640xvasAO",
    ".interaction-container",
    "#eagle-sync-operation",
    "笔记标题",
    "1000000",
    "500",
    "position",
    "storage",
    "https://open.feishu.cn/open-apis/drive/v1/medias/upload_finish",
    "downloadMode",
    "field_id",
    "eagleCreateFolder",
    "showLocalBtn",
    "文件大小超过20M，使用分片上传",
    "format/webp",
    ".note-media,\x20",
    "get",
    "应用尚未开通所需的应用身份权限",
    "标签（文本）",
    "text",
    "100px",
    "POST",
    "querySelector",
    "fontSize",
    "ui_type",
    "endsWith",
    "button",
    "trim",
    "color",
    ".img-container",
    "link",
    "nowrap",
    ".title-wrapper-sIT4aN",
    "parse",
    "span",
    "innerText",
    "Xiaohongshu\x20Downloader:\x20Buttons\x20injected.",
    "同步中\x201%",
    "relative",
    "#fs-btn\x20span",
    "format/jpg",
    "onloadend",
    "4px",
    "8px",
    "同步中\x2010%",
    "上传飞书文件失败",
    "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal",
    "folder-dropdown",
    "Text",
    "find",
    "默认表格",
    ".author-wrapper\x20.username",
    "eagleToken",
    "同步中\x209%",
    "upload_id",
    "some",
    "Found\x20",
    "导入飞书",
    ".fs-dropdown",
    "ip地址（文本）",
    "application/json",
    "href",
    "addEventListener",
    "application/octet-stream",
    "obj_token",
    "同步中\x2090%",
    "borderRadius",
    "12px",
    "5mkpXxk",
    "expire",
    "getAttribute",
    "jimeng.jianying.com",
    "target",
    "src",
    "onmouseout",
    "msg",
    "\x20请将各字段类型修改为括号中的类型或删除",
    "appendChild",
    "hostname",
    "xhs-local-btn",
    "发布时间",
    "showEagleBtn",
    "style",
    "同步中\x2013%",
    ".media-container,\x20",
    "同步失败",
    "同步中\x2012%",
    "data",
    "alignItems",
    "上传分片\x20",
    "local",
  ];
  _0x2594 = function () {
    return _0x5eabb8;
  };
  return _0x2594();
}
async function addRecordToFeishu(_0x34784e, _0x3c8ab2, _0x394d4e, _0x229a9c) {
  return new Promise((_0x4ff1fe, _0x1e1c6a) => {
    const _0x591794 = _0x5a42;
    chrome["runtime"][_0x591794(0x1e4)](
      {
        action: _0x591794(0x267),
        url:
          _0x591794(0x28d) +
          _0x3c8ab2 +
          _0x591794(0x2c1) +
          _0x394d4e +
          _0x591794(0x289),
        method: "POST",
        headers: {
          Authorization: "Bearer\x20" + _0x34784e,
          "Content-Type": _0x591794(0x234),
        },
        data: _0x229a9c,
      },
      (_0x473944) => {
        const _0x5ccd87 = _0x591794;
        (console[_0x5ccd87(0x1b6)](_0x473944),
          _0x473944["data"]["code"] === 0x0
            ? (_0x4ff1fe(!![]), updateFsBtn(_0x5ccd87(0x1a6), !![]))
            : _0x1e1c6a({
                msg: _0x5ccd87(0x2d5),
                errorDetails: _0x473944[_0x5ccd87(0x24f)],
              }));
      },
    );
  });
}
async function initTableField(_0x3478d9, _0x4aefd3, _0xe42108) {
  const _0x5851aa = _0x4f8709;
  let _0x56f8bc = await checkTableFields(_0x3478d9, _0x4aefd3, _0xe42108);
  if (_0x56f8bc["length"] > 0x0) {
    console[_0x5851aa(0x1b6)](_0x5851aa(0x1d2), _0x56f8bc);
    for (let _0x5643d4 of _0x56f8bc) {
      (updateFsBtn(
        _0x5851aa(0x2a1) + (_0x56f8bc[_0x5851aa(0x1b9)](_0x5643d4) + 0xd) + "%",
      ),
        await addTableField(_0x3478d9, _0x4aefd3, _0xe42108, _0x5643d4));
    }
  }
}
function mergeArrays(_0x33cbc8, _0x55d9f7) {
  return _0x33cbc8["map"]((_0x3f79bb, _0x5a9cfb) => {
    const _0x4a918f = _0x5a42;
    if (_0x5a9cfb < _0x55d9f7[_0x4a918f(0x1f1)])
      return { ..._0x3f79bb, ..._0x55d9f7[_0x5a9cfb] };
    return _0x3f79bb;
  });
}
async function updateTableField(_0x30f885, _0x505f95, _0xc97d0c, _0x1fcde0) {
  return new Promise((_0x2a7251, _0x2afa24) => {
    const _0x205705 = _0x5a42;
    chrome[_0x205705(0x2c3)]["sendMessage"](
      {
        action: _0x205705(0x267),
        url:
          "https://open.feishu.cn/open-apis/bitable/v1/apps/" +
          _0x505f95 +
          _0x205705(0x2c1) +
          _0xc97d0c +
          _0x205705(0x2a4) +
          _0x1fcde0[_0x205705(0x202)],
        method: _0x205705(0x1cc),
        headers: {
          Authorization: _0x205705(0x1da) + _0x30f885,
          "Content-Type": _0x205705(0x234),
        },
        data: _0x1fcde0,
      },
      (_0x111357) => {
        const _0x3b5fe6 = _0x205705;
        _0x111357[_0x3b5fe6(0x24f)][_0x3b5fe6(0x266)] === 0x0
          ? _0x2a7251(!![])
          : _0x2afa24({
              msg: "更新多维表格多余字段失败",
              errorDetails: _0x111357["data"],
            });
      },
    );
  });
}
async function addTableField(_0x327c9a, _0x22b1a5, _0x5e91e1, _0x8d0c72) {
  return new Promise((_0x2e0b05, _0x25ddcf) => {
    const _0xb1b9bb = _0x5a42;
    chrome["runtime"][_0xb1b9bb(0x1e4)](
      {
        action: _0xb1b9bb(0x267),
        url:
          _0xb1b9bb(0x28d) +
          _0x22b1a5 +
          _0xb1b9bb(0x2c1) +
          _0x5e91e1 +
          "/fields",
        method: "POST",
        headers: {
          Authorization: _0xb1b9bb(0x1da) + _0x327c9a,
          "Content-Type": _0xb1b9bb(0x234),
        },
        data: _0x8d0c72,
      },
      (_0x503d2c) => {
        const _0x3e29de = _0xb1b9bb;
        (console[_0x3e29de(0x1b6)](_0x3e29de(0x25e), _0x503d2c),
          _0x503d2c[_0x3e29de(0x24f)][_0x3e29de(0x266)] === 0x0
            ? _0x2e0b05(!![])
            : _0x25ddcf({
                msg: _0x3e29de(0x1dd),
                errorDetails: _0x503d2c[_0x3e29de(0x24f)],
              }));
      },
    );
  });
}
async function checkTableFields(_0x45ef94, _0x53a6dc, _0x5d7018) {
  return new Promise((_0x129b10, _0x3f56d6) => {
    const _0xeb749c = _0x5a42;
    chrome[_0xeb749c(0x2c3)][_0xeb749c(0x1e4)](
      {
        action: "feishu_api_request",
        url:
          _0xeb749c(0x28d) +
          _0x53a6dc +
          "/tables/" +
          _0x5d7018 +
          _0xeb749c(0x2b1),
        method: _0xeb749c(0x1b3),
        headers: {
          Authorization: _0xeb749c(0x1da) + _0x45ef94,
          "Content-Type": _0xeb749c(0x234),
        },
      },
      (_0x552d33) => {
        const _0x4e8a39 = _0xeb749c;
        console[_0x4e8a39(0x1b6)](_0x4e8a39(0x254), _0x552d33);
        if (_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x266)] === 0x0) {
          let _0x4f55b8 = [],
            _0x2077be = [];
          updateFsBtn(_0x4e8a39(0x1f0));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x37a05e) => _0x37a05e["field_name"] === _0x4e8a39(0x1fb))
          )
            _0x4f55b8["push"]({ field_name: _0x4e8a39(0x1fb), type: 0xf });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)]["items"][
              _0x4e8a39(0x22f)
            ](
              (_0xf7b06) =>
                _0xf7b06[_0x4e8a39(0x259)] === _0x4e8a39(0x1fb) &&
                _0xf7b06[_0x4e8a39(0x210)] !== "Url",
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x1e3));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x58387b) => _0x58387b[_0x4e8a39(0x259)] === _0x4e8a39(0x292))
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({
              field_name: _0x4e8a39(0x292),
              type: 0x1,
            });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)]["items"]["some"](
              (_0xe4e14b) =>
                _0xe4e14b[_0x4e8a39(0x259)] === _0x4e8a39(0x292) &&
                _0xe4e14b[_0x4e8a39(0x210)] !== _0x4e8a39(0x228),
            ) && _0x2077be["push"](_0x4e8a39(0x2cb));
          updateFsBtn(_0x4e8a39(0x22d));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)]["items"][
              _0x4e8a39(0x22f)
            ]((_0x4e7dee) => _0x4e7dee[_0x4e8a39(0x259)] === "作者")
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({ field_name: "作者", type: 0x1 });
          else
            _0x552d33[_0x4e8a39(0x24f)]["data"][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ](
              (_0x144c70) =>
                _0x144c70[_0x4e8a39(0x259)] === "作者" &&
                _0x144c70[_0x4e8a39(0x210)] !== _0x4e8a39(0x228),
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x2cf));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x3027a0) => _0x3027a0[_0x4e8a39(0x259)] === _0x4e8a39(0x2a3))
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({ field_name: "笔记内容", type: 0x1 });
          else
            _0x552d33[_0x4e8a39(0x24f)]["data"]["items"]["some"](
              (_0xe30919) =>
                _0xe30919["field_name"] === _0x4e8a39(0x2a3) &&
                _0xe30919[_0x4e8a39(0x210)] !== "Text",
            ) && _0x2077be["push"]("笔记内容（文本）");
          updateFsBtn(_0x4e8a39(0x224));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x1ff98f) => _0x1ff98f[_0x4e8a39(0x259)] === "标签")
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({ field_name: "标签", type: 0x1 });
          else
            _0x552d33[_0x4e8a39(0x24f)]["data"]["items"][_0x4e8a39(0x22f)](
              (_0x18321b) =>
                _0x18321b[_0x4e8a39(0x259)] === "标签" &&
                _0x18321b[_0x4e8a39(0x210)] !== "Text",
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x20a));
          if (
            !_0x552d33[_0x4e8a39(0x24f)]["data"][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x41f71c) => _0x41f71c[_0x4e8a39(0x259)] === _0x4e8a39(0x1bb))
          )
            _0x4f55b8["push"]({ field_name: _0x4e8a39(0x1bb), type: 0x11 });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ](
              (_0x55eae8) =>
                _0x55eae8["field_name"] === "图片|视频" &&
                _0x55eae8[_0x4e8a39(0x210)] !== _0x4e8a39(0x296),
            ) && _0x2077be[_0x4e8a39(0x2a7)]("图片|视频（附件）");
          updateFsBtn("同步中\x2011%");
          if (
            !_0x552d33["data"][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x4436e2) => _0x4436e2["field_name"] === _0x4e8a39(0x1f4))
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({
              field_name: _0x4e8a39(0x1f4),
              type: 0x2,
              property: { formatter: "0" },
            });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ](
              (_0x5bb8be) =>
                _0x5bb8be[_0x4e8a39(0x259)] === _0x4e8a39(0x1f4) &&
                _0x5bb8be["ui_type"] !== _0x4e8a39(0x2c4),
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x2ac));
          if (
            !_0x552d33["data"]["data"]["items"][_0x4e8a39(0x22f)](
              (_0x49a4e1) => _0x49a4e1[_0x4e8a39(0x259)] === _0x4e8a39(0x18d),
            )
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({
              field_name: _0x4e8a39(0x18d),
              type: 0x2,
              property: { formatter: "0" },
            });
          else
            _0x552d33["data"][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ](
              (_0x19cb58) =>
                _0x19cb58[_0x4e8a39(0x259)] === _0x4e8a39(0x18d) &&
                _0x19cb58[_0x4e8a39(0x210)] !== _0x4e8a39(0x2c4),
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x2d7));
          updateFsBtn(_0x4e8a39(0x24e));
          if (
            !_0x552d33[_0x4e8a39(0x24f)]["data"][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ]((_0x43d3f2) => _0x43d3f2["field_name"] === "评论数")
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({
              field_name: "评论数",
              type: 0x2,
              property: { formatter: "0" },
            });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              "some"
            ](
              (_0x58b558) =>
                _0x58b558[_0x4e8a39(0x259)] === "评论数" &&
                _0x58b558[_0x4e8a39(0x210)] !== "Number",
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x1c8));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              "some"
            ]((_0x14c566) => _0x14c566[_0x4e8a39(0x259)] === "发布时间")
          )
            _0x4f55b8[_0x4e8a39(0x2a7)]({
              field_name: _0x4e8a39(0x248),
              type: 0x1,
            });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              "some"
            ](
              (_0x482ed9) =>
                _0x482ed9[_0x4e8a39(0x259)] === _0x4e8a39(0x248) &&
                _0x482ed9[_0x4e8a39(0x210)] !== _0x4e8a39(0x228),
            ) && _0x2077be["push"]("发布时间（文本）");
          updateFsBtn(_0x4e8a39(0x24b));
          if (
            !_0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              "some"
            ]((_0x21ed4e) => _0x21ed4e[_0x4e8a39(0x259)] === "ip地址")
          )
            _0x4f55b8["push"]({ field_name: _0x4e8a39(0x2c9), type: 0x1 });
          else
            _0x552d33[_0x4e8a39(0x24f)][_0x4e8a39(0x24f)][_0x4e8a39(0x27a)][
              _0x4e8a39(0x22f)
            ](
              (_0x3dbc76) =>
                _0x3dbc76["field_name"] === _0x4e8a39(0x2c9) &&
                _0x3dbc76[_0x4e8a39(0x210)] !== _0x4e8a39(0x228),
            ) && _0x2077be[_0x4e8a39(0x2a7)](_0x4e8a39(0x233));
          (_0x2077be[_0x4e8a39(0x1f1)] > 0x0 &&
            _0x3f56d6({
              message:
                _0x4e8a39(0x1c5) +
                _0x2077be[_0x4e8a39(0x1df)]("、") +
                _0x4e8a39(0x244),
            }),
            _0x129b10(_0x4f55b8));
        } else
          _0x3f56d6({
            msg: "检查多维表格字段失败",
            errorDetails: _0x552d33[_0x4e8a39(0x24f)],
          });
      },
    );
  });
}
async function getAppToken(_0x343867, _0x10904c) {
  const _0x43f833 = _0x4f8709;
  let _0x5ec310 = _0x10904c[_0x43f833(0x1eb)]("?")[0x0][_0x43f833(0x1eb)]("/");
  if (_0x5ec310[_0x43f833(0x1f1)] < 0x2)
    throw new Error("请输入正确的飞书链接");
  if (_0x5ec310[_0x5ec310[_0x43f833(0x1f1)] - 0x2] === _0x43f833(0x1c0))
    return _0x5ec310[_0x43f833(0x256)]();
  const _0x3300a6 = _0x5ec310["pop"]();
  return new Promise((_0x4cd45e, _0x250007) => {
    const _0x225ec9 = _0x43f833;
    chrome[_0x225ec9(0x2c3)][_0x225ec9(0x1e4)](
      {
        action: "feishu_api_request",
        url:
          "https://open.feishu.cn/open-apis/wiki/v2/spaces/get_node?obj_type=wiki&token=" +
          _0x3300a6,
        method: "GET",
        headers: {
          Authorization: _0x225ec9(0x1da) + _0x343867,
          "Content-Type": _0x225ec9(0x234),
        },
      },
      (_0x22e299) => {
        const _0x59545e = _0x225ec9;
        _0x22e299[_0x59545e(0x24f)][_0x59545e(0x266)] === 0x0
          ? _0x4cd45e(
              _0x22e299["data"][_0x59545e(0x24f)][_0x59545e(0x286)][
                _0x59545e(0x238)
              ],
            )
          : _0x250007({
              msg: "获取知识空间节点失败",
              errorDetails: _0x22e299[_0x59545e(0x24f)],
            });
      },
    );
  });
}
async function getFeishuToken() {
  const _0x5330f9 = _0x4f8709;
  if (tokenData && tokenData[_0x5330f9(0x23d)] > Date[_0x5330f9(0x283)]())
    return tokenData[_0x5330f9(0x27f)];
  return new Promise((_0x202924, _0x4af36d) => {
    const _0x4106c6 = _0x5330f9;
    chrome[_0x4106c6(0x2c3)][_0x4106c6(0x1e4)](
      {
        action: _0x4106c6(0x267),
        url: _0x4106c6(0x226),
        method: _0x4106c6(0x20d),
        data: { app_id: feishuAppId, app_secret: feishuAppSecret },
      },
      (_0x4471ba) => {
        const _0x5d0826 = _0x4106c6;
        _0x4471ba[_0x5d0826(0x24f)][_0x5d0826(0x266)] === 0x0
          ? ((tokenData = {
              token: _0x4471ba["data"]["tenant_access_token"],
              expire:
                Date[_0x5d0826(0x283)]() +
                _0x4471ba[_0x5d0826(0x24f)][_0x5d0826(0x23d)] * 0x3e8,
            }),
            _0x202924(_0x4471ba[_0x5d0826(0x24f)][_0x5d0826(0x298)]))
          : _0x4af36d({
              msg: "获取飞书访问令牌失败",
              errorDetails: _0x4471ba[_0x5d0826(0x24f)],
            });
      },
    );
  });
}
function getNoteContent() {
  const _0x1698c6 = _0x4f8709;
  let _0x477791 = {};
  _0x477791[_0x1698c6(0x1a4)] = {};
  const _0x541457 = window[_0x1698c6(0x29d)][_0x1698c6(0x246)]["includes"](
    _0x1698c6(0x23f),
  );
  if (_0x541457) {
    const _0x56ac77 = document[_0x1698c6(0x20e)](_0x1698c6(0x218));
    if (_0x56ac77) {
      const _0x43be64 = _0x56ac77[_0x1698c6(0x2a9)][_0x1698c6(0x213)]();
      ((_0x477791["fields"][_0x1698c6(0x1fb)] = {
        text: _0x1698c6(0x281) + _0x43be64,
        link: window[_0x1698c6(0x29d)]["href"],
      }),
        (_0x477791[_0x1698c6(0x1a4)]["作者"] = _0x1698c6(0x281)));
    } else
      ((_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x1fb)] = {
        text: _0x1698c6(0x281),
        link: window[_0x1698c6(0x29d)][_0x1698c6(0x235)],
      }),
        (_0x477791[_0x1698c6(0x1a4)]["作者"] = _0x1698c6(0x281)));
    ((_0x477791[_0x1698c6(0x1a4)]["笔记内容"] = ""),
      (_0x477791["fields"]["标签"] = ""),
      (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x1f4)] = 0x0),
      (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x18d)] = 0x0),
      (_0x477791["fields"][_0x1698c6(0x295)] = 0x0),
      (_0x477791[_0x1698c6(0x1a4)]["发布时间"] = ""),
      (_0x477791["fields"][_0x1698c6(0x2c9)] = ""));
  } else {
    const _0x4a0c69 = document["querySelector"](_0x1698c6(0x22b));
    _0x4a0c69 &&
      (_0x477791[_0x1698c6(0x1a4)]["作者"] =
        _0x4a0c69["innerHTML"][_0x1698c6(0x213)]());
    const _0x3fbe92 = document["querySelector"](_0x1698c6(0x1ed));
    _0x3fbe92
      ? (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x1fb)] = {
          text: _0x3fbe92[_0x1698c6(0x278)][_0x1698c6(0x213)](),
          link: window[_0x1698c6(0x29d)][_0x1698c6(0x235)],
        })
      : (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x1fb)] = {
          text: _0x1698c6(0x2bd),
          link: window[_0x1698c6(0x29d)][_0x1698c6(0x235)],
        });
    const _0x175bc5 = document[_0x1698c6(0x20e)]("#noteContainer")[
      _0x1698c6(0x23e)
    ](_0x1698c6(0x271));
    _0x175bc5 === "video"
      ? (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x292)] = "视频")
      : (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x292)] = "图文");
    const _0x21d668 = document[_0x1698c6(0x20e)](_0x1698c6(0x1a9));
    _0x21d668 &&
      (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x2a3)] =
        _0x21d668[_0x1698c6(0x278)]["trim"]());
    const _0x59f946 = document[_0x1698c6(0x1c3)](_0x1698c6(0x274));
    _0x59f946[_0x1698c6(0x1f1)] > 0x0 &&
      ((_0x477791[_0x1698c6(0x1a4)]["标签"] = Array[_0x1698c6(0x2e1)](
        _0x59f946,
      )[_0x1698c6(0x29a)]((_0x2be0a6) =>
        _0x2be0a6[_0x1698c6(0x278)][_0x1698c6(0x213)](),
      )),
      (_0x477791[_0x1698c6(0x1a4)]["标签"] =
        _0x477791["fields"]["标签"][_0x1698c6(0x1df)]("\x20")));
    const _0x1d7027 = document[_0x1698c6(0x20e)](_0x1698c6(0x1d3));
    _0x1d7027 &&
      (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x1f4)] = setCount(
        _0x1d7027[_0x1698c6(0x278)][_0x1698c6(0x213)](),
      ));
    const _0x129c3a = document[_0x1698c6(0x20e)](_0x1698c6(0x282));
    _0x129c3a &&
      (_0x477791["fields"][_0x1698c6(0x18d)] = setCount(
        _0x129c3a[_0x1698c6(0x278)][_0x1698c6(0x213)](),
      ));
    const _0x3e26ba = document[_0x1698c6(0x20e)](
      ".interact-container\x20.chat-wrapper\x20.count",
    );
    _0x3e26ba &&
      (_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x295)] = setCount(
        _0x3e26ba["innerHTML"][_0x1698c6(0x213)](),
      ));
    const _0x1de50f = document[_0x1698c6(0x20e)](_0x1698c6(0x29b));
    if (_0x1de50f) {
      let _0x5beb83 = _0x1de50f[_0x1698c6(0x278)]
        [_0x1698c6(0x213)]()
        [_0x1698c6(0x1eb)]("\x20");
      ((_0x5beb83 = _0x5beb83[_0x1698c6(0x1de)](
        (_0x5e3d4e) => _0x5e3d4e !== "编辑于",
      )),
        _0x5beb83[_0x1698c6(0x1f1)] > 0x1
          ? ((_0x477791[_0x1698c6(0x1a4)][_0x1698c6(0x248)] = _0x5beb83[
              _0x1698c6(0x191)
            ](0x0, -0x1)[_0x1698c6(0x1df)]("\x20")),
            (_0x477791["fields"]["ip地址"] =
              _0x5beb83[_0x5beb83[_0x1698c6(0x1f1)] - 0x1]))
          : (_0x477791[_0x1698c6(0x1a4)]["发布时间"] =
              _0x5beb83[_0x1698c6(0x1df)]("\x20")));
    }
  }
  return _0x477791;
}
async function getFileToken(_0x298b34, _0x27a846) {
  const _0x2dc4e1 = _0x4f8709;
  let _0x3cb79c = await getMediaUrls();
  console["log"](_0x2dc4e1(0x25b), _0x3cb79c);
  if (_0x3cb79c["length"] === 0x0) throw new Error(_0x2dc4e1(0x2bc));
  let _0x282c2e = [];
  const _0x426778 = (0x41 / _0x3cb79c["length"])[_0x2dc4e1(0x197)](0x1);
  for (let _0x5267e6 of _0x3cb79c) {
    let _0x2f11c0 = await getFileBinaryContent(_0x5267e6),
      _0x121bb3 = Date[_0x2dc4e1(0x283)]() + _0x2dc4e1(0x258),
      _0x1c36f3 = _0x2dc4e1(0x1c7);
    _0x5267e6[_0x2dc4e1(0x1b9)](_0x2dc4e1(0x263)) > -0x1 &&
      ((_0x1c36f3 = _0x2dc4e1(0x273)),
      (_0x121bb3 = Date["now"]() + _0x2dc4e1(0x1bc)));
    let _0x5b978d = "";
    (_0x2f11c0 && _0x2f11c0["byteLength"] > 0x400 * 0x400 * 0x14
      ? (console[_0x2dc4e1(0x1b6)](_0x2dc4e1(0x205)),
        (_0x5b978d = await multipartUploadMediaToFs(
          _0x298b34,
          _0x27a846,
          _0x121bb3,
          _0x1c36f3,
          _0x2f11c0,
        )))
      : (_0x5b978d = await uploadMediaToFs(
          _0x298b34,
          _0x27a846,
          _0x121bb3,
          _0x1c36f3,
          _0x2f11c0,
        )),
      updateFsBtn(
        "同步中\x20" +
          (_0x3cb79c[_0x2dc4e1(0x1b9)](_0x5267e6) * _0x426778 + 0x19)[
            _0x2dc4e1(0x197)
          ](0x1) +
          "%",
      ),
      _0x282c2e[_0x2dc4e1(0x2a7)](_0x5b978d));
  }
  return _0x282c2e;
}
async function multipartUploadMediaToFs(
  _0x10ca1a,
  _0x49ffaa,
  _0x491ae6,
  _0x2cef14,
  _0x3ce887,
) {
  const _0x4e440c = _0x4f8709;
  let _0x324244 = _0x3ce887[_0x4e440c(0x1bd)],
    _0x1af18e = await uploadPrepare(
      _0x10ca1a,
      _0x49ffaa,
      _0x491ae6,
      _0x2cef14,
      _0x324244,
    );
  const _0x1215d2 = _0x1af18e[_0x4e440c(0x25f)],
    _0x43f4dc = _0x1af18e["block_num"],
    _0xbec055 = _0x1af18e[_0x4e440c(0x22e)];
  for (let _0x2240f1 = 0x0; _0x2240f1 < _0x43f4dc; _0x2240f1++) {
    const _0x37a1c0 = _0x2240f1 * _0x1215d2,
      _0x3edaf6 = Math["min"](_0x37a1c0 + _0x1215d2, _0x324244),
      _0xba4ff1 = _0x3ce887[_0x4e440c(0x191)](_0x37a1c0, _0x3edaf6);
    (console["log"](
      _0x4e440c(0x251) +
        (_0x2240f1 + 0x1) +
        "/" +
        _0x43f4dc +
        "，" +
        _0x37a1c0 +
        "-" +
        _0x3edaf6 +
        _0x4e440c(0x297) +
        _0x324244 / 0x400 +
        _0x4e440c(0x192) +
        _0xba4ff1[_0x4e440c(0x1bd)] / 0x400 +
        _0x4e440c(0x1c4),
    ),
      (uploadResp = await uploadPart(
        _0x10ca1a,
        _0xbec055,
        _0x2240f1,
        _0xba4ff1[_0x4e440c(0x1bd)],
        _0xba4ff1,
      )));
  }
  let _0x6a0e1c = await uploadFinish(_0x10ca1a, _0xbec055, _0x43f4dc);
  return (
    console[_0x4e440c(0x1b6)](_0x4e440c(0x2d1), _0x6a0e1c),
    { file_token: _0x6a0e1c[_0x4e440c(0x2c0)] }
  );
}
async function uploadPrepare(
  _0x1d3d65,
  _0x371dc6,
  _0x2ca419,
  _0x30fad3,
  _0x16dff9,
) {
  return new Promise((_0x53c398, _0x1afe00) => {
    const _0x428ad2 = _0x5a42;
    chrome["runtime"][_0x428ad2(0x1e4)](
      {
        action: "feishu_api_request",
        url: "https://open.feishu.cn/open-apis/drive/v1/medias/upload_prepare",
        method: _0x428ad2(0x20d),
        headers: { Authorization: _0x428ad2(0x1da) + _0x1d3d65 },
        data: {
          extra: _0x428ad2(0x2df) + _0x371dc6 + "\x22}",
          file_name: _0x2ca419,
          parent_node: _0x371dc6,
          parent_type: _0x30fad3,
          size: _0x16dff9,
        },
      },
      (_0x40a963) => {
        const _0x4d3304 = _0x428ad2;
        (console["log"](_0x40a963),
          _0x40a963[_0x4d3304(0x24f)]["code"] === 0x0
            ? _0x53c398(_0x40a963["data"][_0x4d3304(0x24f)])
            : _0x1afe00({
                msg: _0x4d3304(0x1ab),
                errorDetails: _0x40a963[_0x4d3304(0x24f)],
              }));
      },
    );
  });
}
async function uploadPart(
  _0x59c483,
  _0x595ca6,
  _0x52e19a,
  _0x38bc57,
  _0x11bf00,
) {
  const _0x377266 = new FileReader();
  return new Promise((_0x52aab7, _0x32a55c) => {
    const _0x501c17 = _0x5a42;
    ((_0x377266[_0x501c17(0x221)] = function () {
      const _0x59e6f0 = _0x501c17,
        _0x4272ca = _0x377266["result"]["split"](","),
        _0x275c10 =
          _0x4272ca[_0x59e6f0(0x1f1)] > 0x1 ? _0x4272ca[0x1] : _0x4272ca[0x0];
      chrome[_0x59e6f0(0x2c3)][_0x59e6f0(0x1e4)](
        {
          action: _0x59e6f0(0x267),
          url: "https://open.feishu.cn/open-apis/drive/v1/medias/upload_part",
          method: _0x59e6f0(0x20d),
          headers: { Authorization: _0x59e6f0(0x1da) + _0x59c483 },
          fileData: {
            upload_id: _0x595ca6,
            seq: _0x52e19a,
            size: _0x38bc57,
            binaryContent: _0x275c10,
          },
          isFormData: !![],
        },
        (_0x6ff7de) => {
          const _0x30e409 = _0x59e6f0;
          (console[_0x30e409(0x1b6)](_0x30e409(0x2af), _0x6ff7de),
            _0x6ff7de[_0x30e409(0x24f)][_0x30e409(0x266)] === 0x0
              ? _0x52aab7(_0x6ff7de[_0x30e409(0x24f)][_0x30e409(0x24f)])
              : _0x32a55c({
                  msg: _0x30e409(0x19c),
                  errorDetails: _0x6ff7de[_0x30e409(0x24f)],
                }));
        },
      );
    }),
      (_0x377266["onerror"] = function () {
        const _0x4c4ffc = _0x501c17;
        _0x32a55c({ message: _0x4c4ffc(0x285) });
      }),
      _0x377266["readAsDataURL"](
        new Blob([_0x11bf00], { type: _0x501c17(0x237) }),
      ));
  });
}
async function uploadFinish(_0x2531ce, _0x3ee780, _0x13b4fa) {
  return new Promise((_0x166c66, _0x33bd25) => {
    const _0x4d1de2 = _0x5a42;
    chrome[_0x4d1de2(0x2c3)][_0x4d1de2(0x1e4)](
      {
        action: _0x4d1de2(0x267),
        url: _0x4d1de2(0x200),
        method: _0x4d1de2(0x20d),
        headers: { Authorization: _0x4d1de2(0x1da) + _0x2531ce },
        data: { upload_id: _0x3ee780, block_num: _0x13b4fa },
      },
      (_0x1161bc) => {
        const _0x1c39c0 = _0x4d1de2;
        (console["log"](_0x1161bc),
          _0x1161bc[_0x1c39c0(0x24f)]["code"] === 0x0
            ? _0x166c66(_0x1161bc[_0x1c39c0(0x24f)][_0x1c39c0(0x24f)])
            : _0x33bd25({
                msg: _0x1c39c0(0x2a8),
                errorDetails: _0x1161bc["data"],
              }));
      },
    );
  });
}
async function uploadMediaToFs(
  _0x36f337,
  _0x2fce57,
  _0x461093,
  _0x49221a,
  _0xb49050,
) {
  const _0x19dd21 = new FileReader();
  return new Promise((_0x2610ed, _0x32b4e4) => {
    const _0x58f401 = _0x5a42;
    ((_0x19dd21[_0x58f401(0x221)] = function () {
      const _0x2472ca = _0x58f401,
        _0x2e207 = _0x19dd21["result"][_0x2472ca(0x1eb)](","),
        _0x1c345f =
          _0x2e207[_0x2472ca(0x1f1)] > 0x1 ? _0x2e207[0x1] : _0x2e207[0x0];
      chrome[_0x2472ca(0x2c3)][_0x2472ca(0x1e4)](
        {
          action: _0x2472ca(0x267),
          url: _0x2472ca(0x18f),
          method: _0x2472ca(0x20d),
          headers: { Authorization: _0x2472ca(0x1da) + _0x36f337 },
          fileData: {
            parent_type: _0x49221a,
            parent_node: _0x2fce57,
            file_name: _0x461093,
            binaryContent: _0x1c345f,
          },
          isFormData: !![],
        },
        (_0x4f05ec) => {
          const _0x792aff = _0x2472ca;
          _0x4f05ec[_0x792aff(0x24f)][_0x792aff(0x266)] === 0x0
            ? _0x2610ed(_0x4f05ec["data"]["data"])
            : _0x32b4e4({
                msg: _0x792aff(0x225),
                errorDetails: _0x4f05ec[_0x792aff(0x24f)],
              });
        },
      );
    }),
      (_0x19dd21["onerror"] = function () {
        _0x32b4e4({ message: "上传飞书文件失败:文件读取失败" });
      }),
      _0x19dd21[_0x58f401(0x198)](
        new Blob([_0xb49050], { type: "application/octet-stream" }),
      ));
  });
}
async function getMediaUrls() {
  const _0x1fcaf8 = _0x4f8709;
  let _0x13b18b = Array[_0x1fcaf8(0x2e1)](
    document[_0x1fcaf8(0x1c3)](_0x1fcaf8(0x215)),
  );
  _0x13b18b = _0x13b18b["filter"](
    (_0x3896c1) => !_0x3896c1[_0x1fcaf8(0x20e)](_0x1fcaf8(0x2cd)),
  );
  let _0xd239bd = _0x13b18b[_0x1fcaf8(0x29a)](
    (_0xc941e6) =>
      _0xc941e6[_0x1fcaf8(0x20e)](_0x1fcaf8(0x28a))[_0x1fcaf8(0x241)],
  );
  console[_0x1fcaf8(0x1b6)]({ images: _0xd239bd });
  let _0x3c4cd1 = [];
  const _0x1ed8a0 = document[_0x1fcaf8(0x20e)](
    "meta[property=\x22og:video\x22],\x20meta[name=\x22og:video\x22]",
  );
  _0x1ed8a0 &&
    _0x1ed8a0[_0x1fcaf8(0x269)] &&
    _0x3c4cd1[_0x1fcaf8(0x2a7)](_0x1ed8a0[_0x1fcaf8(0x269)]);
  try {
    console[_0x1fcaf8(0x1b6)](_0x1fcaf8(0x2dd));
    const _0x24d0bc = await fetch(window[_0x1fcaf8(0x29d)]["href"]),
      _0x367342 = await _0x24d0bc[_0x1fcaf8(0x20b)](),
      _0x15834d = /"masterUrl":"([^"]+)"/g,
      _0x71d1de = [..._0x367342[_0x1fcaf8(0x1d8)](_0x15834d)];
    _0x71d1de["length"] > 0x0 &&
      _0x71d1de["forEach"]((_0x2d7fab) => {
        const _0x355daa = _0x1fcaf8;
        if (_0x2d7fab[0x1])
          try {
            let _0x5e09d7 = JSON[_0x355daa(0x219)](
              "\x22" + _0x2d7fab[0x1] + "\x22",
            );
            _0x5e09d7[_0x355daa(0x299)](_0x355daa(0x1b0)) &&
              _0x3c4cd1[_0x355daa(0x2a7)](_0x5e09d7);
          } catch (_0x21ed72) {
            let _0x593d46 = _0x2d7fab[0x1]["replace"](/\\u002F/g, "/");
            _0x593d46["startsWith"](_0x355daa(0x1b0)) &&
              _0x3c4cd1[_0x355daa(0x2a7)](_0x593d46);
          }
      });
  } catch (_0x39e41a) {
    console[_0x1fcaf8(0x2e3)](
      "Error\x20fetching/parsing\x20video\x20from\x20fresh\x20HTML:",
      _0x39e41a,
    );
  }
  const _0x27f395 = Array[_0x1fcaf8(0x2e1)](
      document[_0x1fcaf8(0x1c3)]("video,\x20.player-video"),
    ),
    _0x496cb = _0x27f395[_0x1fcaf8(0x29a)](
      (_0x4d12ed) =>
        _0x4d12ed[_0x1fcaf8(0x241)] ||
        (_0x4d12ed[_0x1fcaf8(0x20e)](_0x1fcaf8(0x1ac))
          ? _0x4d12ed[_0x1fcaf8(0x20e)](_0x1fcaf8(0x1ac))[_0x1fcaf8(0x241)]
          : null),
    )["filter"](
      (_0x374832) =>
        _0x374832 &&
        _0x374832[_0x1fcaf8(0x299)]("http") &&
        !_0x374832[_0x1fcaf8(0x299)]("blob:"),
    );
  _0x3c4cd1["push"](..._0x496cb);
  const _0x4cb41f = _0xd239bd[_0x1fcaf8(0x29a)]((_0x3242b1) => {
    const _0x16c7d9 = _0x1fcaf8;
    return (
      _0x3242b1["includes"]("format/webp") &&
        (_0x3242b1 = _0x3242b1[_0x16c7d9(0x2dc)](
          _0x16c7d9(0x206),
          _0x16c7d9(0x220),
        )),
      _0x3242b1
    );
  })
    [_0x1fcaf8(0x1de)](
      (_0x835f2c) => _0x835f2c && _0x835f2c["startsWith"]("http"),
    )
    [_0x1fcaf8(0x1de)](
      (_0x138b68) =>
        !_0x138b68[_0x1fcaf8(0x19a)](_0x1fcaf8(0x1e0)) &&
        !_0x138b68[_0x1fcaf8(0x19a)](_0x1fcaf8(0x2e2)),
    );
  let _0x2347c7 = [];
  _0x3c4cd1 = [...new Set(_0x3c4cd1)];
  if (_0x3c4cd1["length"] > 0x0) {
    console["log"](
      _0x1fcaf8(0x230) + _0x3c4cd1[_0x1fcaf8(0x1f1)] + _0x1fcaf8(0x29f),
    );
    const _0x409d00 = _0x3c4cd1["find"]((_0x34f813) =>
        _0x34f813["split"]("?")[0x0][_0x1fcaf8(0x211)](_0x1fcaf8(0x1cb)),
      ),
      _0x10dc8a = _0x3c4cd1[_0x1fcaf8(0x229)]((_0x3ae4d9) =>
        _0x3ae4d9[_0x1fcaf8(0x1eb)]("?")[0x0]["endsWith"](_0x1fcaf8(0x25d)),
      ),
      _0x24bcdf = _0x3c4cd1[_0x1fcaf8(0x229)]((_0x5e3435) =>
        _0x5e3435[_0x1fcaf8(0x1eb)]("?")[0x0][_0x1fcaf8(0x211)](
          _0x1fcaf8(0x194),
        ),
      ),
      _0x2a512d = _0x3c4cd1["find"]((_0x540604) =>
        _0x540604["split"]("?")[0x0]["endsWith"](_0x1fcaf8(0x27c)),
      );
    if (_0x409d00) _0x2347c7[_0x1fcaf8(0x2a7)](_0x409d00);
    else {
      if (_0x10dc8a) _0x2347c7["push"](_0x10dc8a);
      else {
        if (_0x24bcdf) _0x2347c7["push"](_0x24bcdf);
        else
          _0x2a512d
            ? _0x2347c7[_0x1fcaf8(0x2a7)](_0x2a512d)
            : (_0x2347c7 = [..._0x3c4cd1]);
      }
    }
  }
  return (
    (_0x2347c7 = [..._0x2347c7, ..._0x4cb41f]),
    (_0x2347c7 = _0x2347c7["filter"](
      (_0x4be3f4, _0x48060a, _0x2c3b43) =>
        _0x2c3b43["indexOf"](_0x4be3f4) === _0x48060a,
    )),
    _0x2347c7
  );
}
async function getFileBinaryContent(_0x2088a8, _0x18a8eb = {}) {
  const _0xb3ec60 = await fetch(_0x2088a8, _0x18a8eb);
  if (!_0xb3ec60["ok"])
    throw new Error(
      "Failed\x20to\x20fetch\x20file:\x20" + _0xb3ec60["statusText"],
    );
  return await _0xb3ec60["arrayBuffer"]();
}
function injectButton(_0x49476d = null) {
  const _0x1b73e0 = _0x4f8709;
  if (!_0x49476d) {
    chrome[_0x1b73e0(0x1ff)][_0x1b73e0(0x252)][_0x1b73e0(0x208)](
      { showLocalBtn: !![], showEagleBtn: ![], showFeishuBtn: ![] },
      (_0x4146ca) => {
        injectButton(_0x4146ca);
      },
    );
    return;
  }
  if (document["querySelector"](_0x1b73e0(0x1ad))) return;
  const _0x639c8c = document[_0x1b73e0(0x20e)](
    _0x1b73e0(0x24c) +
      ".note-content\x20.left-card,\x20" +
      _0x1b73e0(0x207) +
      "[data-v-1c9f8dfe],\x20" +
      _0x1b73e0(0x2d0) +
      _0x1b73e0(0x1f9),
  );
  if (_0x639c8c) {
    const _0x2c520a = window[_0x1b73e0(0x2b0)](_0x639c8c);
    _0x2c520a[_0x1b73e0(0x1fe)] === _0x1b73e0(0x1a5) &&
      (_0x639c8c[_0x1b73e0(0x24a)]["position"] = _0x1b73e0(0x21e));
    const _0xe0a871 = document[_0x1b73e0(0x2a0)](_0x1b73e0(0x2ca));
    ((_0xe0a871[_0x1b73e0(0x2ae)] = _0x1b73e0(0x255)),
      (_0xe0a871["style"][_0x1b73e0(0x1fe)] = _0x1b73e0(0x253)),
      (_0xe0a871[_0x1b73e0(0x24a)][_0x1b73e0(0x28c)] = _0x1b73e0(0x2da)),
      (_0xe0a871["style"]["left"] = "16px"),
      (_0xe0a871[_0x1b73e0(0x24a)][_0x1b73e0(0x1ec)] = _0x1b73e0(0x2d2)),
      (_0xe0a871[_0x1b73e0(0x24a)][_0x1b73e0(0x290)] = _0x1b73e0(0x223)),
      (_0xe0a871[_0x1b73e0(0x24a)][_0x1b73e0(0x1b4)] = _0x1b73e0(0x268)));
    _0x49476d["showLocalBtn"] &&
      _0xe0a871[_0x1b73e0(0x245)](createLocalButton());
    _0x49476d[_0x1b73e0(0x249)] &&
      _0xe0a871["appendChild"](createEagleButton());
    _0x49476d[_0x1b73e0(0x28e)] && _0xe0a871["appendChild"](createFsButton());
    _0xe0a871[_0x1b73e0(0x2d6)][_0x1b73e0(0x1f1)] > 0x0 &&
      (_0x639c8c["appendChild"](_0xe0a871), console["log"](_0x1b73e0(0x21c)));
    return;
  }
}
function injectModal() {
  const _0x3708c7 = _0x4f8709;
  console["log"](_0x3708c7(0x2bb));
  if (document["querySelector"](_0x3708c7(0x18e))) return;
  const _0x8626d0 = document[_0x3708c7(0x2a0)](_0x3708c7(0x2ca));
  ((_0x8626d0[_0x3708c7(0x2ae)] = _0x3708c7(0x264)),
    (_0x8626d0[_0x3708c7(0x24a)]["display"] = _0x3708c7(0x1f5)),
    (_0x8626d0["style"][_0x3708c7(0x1fe)] = _0x3708c7(0x294)),
    (_0x8626d0["style"][_0x3708c7(0x28c)] = "0"),
    (_0x8626d0[_0x3708c7(0x24a)][_0x3708c7(0x265)] = "0"),
    (_0x8626d0[_0x3708c7(0x24a)][_0x3708c7(0x1d6)] = "0"),
    (_0x8626d0[_0x3708c7(0x24a)]["bottom"] = "0"),
    (_0x8626d0[_0x3708c7(0x24a)]["background"] = _0x3708c7(0x1f2)),
    (_0x8626d0[_0x3708c7(0x24a)][_0x3708c7(0x29c)] = _0x3708c7(0x1a1)),
    (_0x8626d0[_0x3708c7(0x24a)]["zIndex"] = _0x3708c7(0x2be)),
    (_0x8626d0[_0x3708c7(0x24a)]["alignItems"] = _0x3708c7(0x26b)),
    (_0x8626d0[_0x3708c7(0x24a)]["justifyContent"] = _0x3708c7(0x26b)),
    (_0x8626d0["style"]["opacity"] = "0"),
    (_0x8626d0[_0x3708c7(0x24a)][_0x3708c7(0x1d7)] = _0x3708c7(0x291)));
  const _0x3ea573 = document[_0x3708c7(0x2a0)](_0x3708c7(0x2ca));
  _0x3ea573[_0x3708c7(0x2ae)] = _0x3708c7(0x1ee);
  const _0xb44ffd = document[_0x3708c7(0x2a0)]("h3");
  ((_0xb44ffd[_0x3708c7(0x2a9)] = "提示"),
    _0x3ea573[_0x3708c7(0x245)](_0xb44ffd));
  const _0x43e547 = document[_0x3708c7(0x2a0)]("div");
  ((_0x43e547[_0x3708c7(0x2ae)] = _0x3708c7(0x1bf)),
    _0x3ea573[_0x3708c7(0x245)](_0x43e547));
  const _0x43a50d = document["createElement"](_0x3708c7(0x2ca));
  _0x43a50d[_0x3708c7(0x2ae)] = _0x3708c7(0x27b);
  const _0x27d082 = document[_0x3708c7(0x2a0)](_0x3708c7(0x212));
  ((_0x27d082[_0x3708c7(0x2ae)] = _0x3708c7(0x2d8)),
    (_0x27d082["textContent"] = "关闭"),
    (_0x27d082["onclick"] = (_0x4a8d35) => {
      const _0x45934c = _0x3708c7;
      (_0x4a8d35[_0x45934c(0x25c)](),
        _0x8626d0["classList"]["remove"]("show"),
        (_0x8626d0[_0x45934c(0x24a)][_0x45934c(0x1ec)] = "none"),
        (_0x8626d0[_0x45934c(0x24a)]["opacity"] = "0"));
    }),
    _0x43a50d["appendChild"](_0x27d082),
    _0x3ea573["appendChild"](_0x43a50d),
    _0x8626d0["appendChild"](_0x3ea573),
    document[_0x3708c7(0x1e2)][_0x3708c7(0x245)](_0x8626d0));
}
function setCount(_0x24696c) {
  const _0x3735b3 = _0x4f8709;
  return (
    (_0x24696c = _0x24696c[_0x3735b3(0x2dc)]("收藏", "0")),
    (_0x24696c = _0x24696c[_0x3735b3(0x2dc)]("点赞", "0")),
    (_0x24696c = _0x24696c["replace"]("评论", "0")),
    _0x24696c[_0x3735b3(0x19a)]("万")
      ? (_0x24696c = Number(_0x24696c["replace"]("万", "")) * 0x2710)
      : (_0x24696c = Number(_0x24696c)),
    _0x24696c
  );
}
function showErr(_0x22d0bf) {
  const _0x25cf20 = _0x4f8709,
    _0x3d3c00 = document[_0x25cf20(0x20e)](_0x25cf20(0x18e));
  _0x3d3c00 &&
    ((_0x3d3c00[_0x25cf20(0x24a)][_0x25cf20(0x1ec)] = _0x25cf20(0x2d2)),
    _0x3d3c00["classList"]["add"]("show"),
    (_0x3d3c00[_0x25cf20(0x24a)][_0x25cf20(0x19d)] = "1"));
  const _0x575e83 = document[_0x25cf20(0x20e)](".xhs-modal-wrapper-tips");
  _0x575e83 &&
    (_0x22d0bf[_0x25cf20(0x19a)](_0x25cf20(0x209))
      ? (_0x575e83["innerHTML"] = _0x22d0bf["replace"](
          /(https?:\/\/[^\s]+)/g,
          _0x25cf20(0x1e9),
        ))
      : (_0x575e83[_0x25cf20(0x278)] = _0x22d0bf[_0x25cf20(0x2dc)](
          /(https?:\/\/[^\s]+)/g,
          _0x25cf20(0x199),
        )));
}
function _0x5a42(_0x1cd8d7, _0xd85b56) {
  const _0x259453 = _0x2594();
  return (
    (_0x5a42 = function (_0x5a42dd, _0x41222b) {
      _0x5a42dd = _0x5a42dd - 0x18d;
      let _0x2b655f = _0x259453[_0x5a42dd];
      return _0x2b655f;
    }),
    _0x5a42(_0x1cd8d7, _0xd85b56)
  );
}
function updateFsBtn(_0x98cdb9, _0x237237 = ![]) {
  const _0x416e79 = _0x4f8709;
  console["log"](_0x98cdb9);
  const _0x4ad05e = document[_0x416e79(0x20e)](_0x416e79(0x21f));
  if (!_0x4ad05e) return;
  ((_0x4ad05e["textContent"] = _0x98cdb9),
    _0x237237 &&
      setTimeout(() => {
        const _0x78ec3 = _0x416e79,
          _0x393251 = document["querySelector"]("#fs-btn");
        (_0x393251 &&
          (_0x393251[_0x78ec3(0x24a)][_0x78ec3(0x195)] = _0x78ec3(0x270)),
          updateFsBtn(_0x78ec3(0x231)));
      }, 0x4b0));
}
function getClientId() {
  const _0x39b622 = _0x4f8709;
  chrome[_0x39b622(0x2c3)][_0x39b622(0x1e4)](
    { action: _0x39b622(0x2b9) },
    (_0x8d97e4) => {
      const _0x147549 = _0x39b622;
      if (_0x8d97e4 && _0x8d97e4[_0x147549(0x2d3)])
        return (
          console[_0x147549(0x1b6)](
            "通过消息传递获取客户端唯一标识:",
            _0x8d97e4[_0x147549(0x2d3)],
          ),
          _0x8d97e4[_0x147549(0x2d3)]
        );
      else console["error"](_0x147549(0x1b5));
    },
  );
}
const observer = new MutationObserver((_0x4078cd) => {
  const _0x39b42f = _0x4f8709,
    _0x48fb58 = document["querySelector"](_0x39b42f(0x1fa));
  if (_0x48fb58) _0x48fb58[_0x39b42f(0x1dc)]();
  injectButton();
});
(observer[_0x4f8709(0x275)](document[_0x4f8709(0x1e2)], {
  childList: !![],
  subtree: !![],
}),
  setTimeout(injectButton, 0x3e8),
  setTimeout(injectButton, 0xbb8),
  setTimeout(injectModal, 0xbb8));
