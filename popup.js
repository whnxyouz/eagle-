const _0x1249dc = _0x64c9;
function _0x37c9() {
  const _0x2fd07f = [
    "showLocalBtn",
    "默认\x20(不指定文件夹)",
    "donateBtn",
    "eagleFolders",
    "编辑文件夹",
    "feishuDefaultLink",
    "newFeishuLink",
    "keypress",
    "name",
    "credential-empty",
    "showEagleBtn",
    "some",
    "folderList",
    "target",
    "length",
    ".feishu-radio",
    "showFeishuBtn",
    "donateModal",
    "feishuLink",
    "currentEditingLinkIndex",
    "cloneNode",
    "eagleTokenModal",
    "focus",
    "cancelFolderBtn",
    "#666",
    "••••",
    "_blank",
    "folderModalTitle",
    ".dropdown-menu",
    "1812OymWbL",
    "cardEagle",
    "saveFolderBtn",
    "appendChild",
    "<div\x20class=\x22help-text\x22\x20style=\x22text-align:center;\x20padding:\x2015px;\x22>暂无配置表格</div>",
    ".delete-feishu",
    "set",
    "communityModal",
    "5331870IOZkIz",
    "eagleAuthorTag",
    "saveEagleTokenBtn",
    "link",
    "eagleToken",
    "change",
    "添加表格链接",
    "DOMContentLoaded",
    "/auth?q=wiki:node:read,base:field:create,base:field:read,base:record:create,docs:document.media:upload&op_from=openapi&token_type=tenant",
    "remove",
    "add",
    "addFeishuContainer",
    "includes",
    "7BgAPjK",
    "feishuAppIdDisplay",
    "storage",
    "showAddFeishuBtn",
    "tipsMsg",
    "active",
    "https://open.feishu.cn/app/",
    "Enter",
    "名称已存在",
    "closeTipsBtn",
    "communityBtn",
    "1547325gtcNWD",
    "feishuAppIdInput",
    "select",
    ".folder-name",
    "feishuLinkModalTitle",
    "querySelector",
    "showAddFolderBtn",
    "editEagleTokenBtn",
    "open",
    "eagleCreateFolder",
    "onclick",
    "folderModal",
    "stopPropagation",
    "toggle",
    "3175344CiubtX",
    "newFolderName",
    "添加文件夹",
    ".edit-feishu",
    "textContent",
    "selected",
    "10EiItvD",
    "helpFeishuCredsBtn",
    "Escape",
    "none",
    "未设置",
    "key",
    "请输入名称和链接",
    ".more-btn",
    "content",
    "10197192uLgCkC",
    "addEventListener",
    "display",
    "688346uOzNlF",
    "show",
    "1293ndvQli",
    "local",
    "feishuLinks",
    "addFolderContainer",
    ".feishu-link",
    "请先设置飞书\x20App\x20ID",
    "feishuLinkUrlInput",
    "19624833GxUUeo",
    "downloadMode",
    "forEach",
    "eagleTokenInput",
    "newFeishuName",
    ".folder-radio",
    ".feishu-name",
    "input[name=\x22defaultFolder\x22]:checked",
    "feishuAppSecret",
    "eagleAutoTag",
    "feishu",
    "saveFeishuCredsBtn",
    "folder",
    "preventDefault",
    "style",
    ".more-btn.active",
    "checked",
    "querySelectorAll",
    "eagleImportMode",
    "cardFeishu",
    "feishuAppSecretInput",
    "trim",
    "value",
    "push",
    "getElementById",
    "saveFeishuLinkBtn",
    "feishuAppId",
    "direct",
    ".dropdown-menu.show",
    "cancelFeishuLinkBtn",
    "click",
    ".edit-folder",
    ".list-item-actions",
    "classList",
    "feishuItemTemplate",
    "folderItemTemplate",
    "block",
    "title",
    "get",
    "feishuSyncMedia",
    "innerHTML",
  ];
  _0x37c9 = function () {
    return _0x2fd07f;
  };
  return _0x37c9();
}
(function (_0x84baf2, _0x26e0a3) {
  const _0x4df046 = _0x64c9,
    _0x44ceda = _0x84baf2();
  while (!![]) {
    try {
      const _0x35a6c3 =
        parseInt(_0x4df046(0x226)) / 0x1 +
        (-parseInt(_0x4df046(0x1e6)) / 0x2) *
          (parseInt(_0x4df046(0x228)) / 0x3) +
        parseInt(_0x4df046(0x214)) / 0x4 +
        -parseInt(_0x4df046(0x206)) / 0x5 +
        (parseInt(_0x4df046(0x1ee)) / 0x6) *
          (parseInt(_0x4df046(0x1fb)) / 0x7) +
        parseInt(_0x4df046(0x223)) / 0x8 +
        (parseInt(_0x4df046(0x22f)) / 0x9) *
          (-parseInt(_0x4df046(0x21a)) / 0xa);
      if (_0x35a6c3 === _0x26e0a3) break;
      else _0x44ceda["push"](_0x44ceda["shift"]());
    } catch (_0x39b34b) {
      _0x44ceda["push"](_0x44ceda["shift"]());
    }
  }
})(_0x37c9, 0xbac3c);
let eagleFolders = [],
  eagleDefaultFolder = "",
  feishuLinks = [],
  feishuDefaultLink = "",
  feishuAppId = "";
document[_0x1249dc(0x224)](_0x1249dc(0x1f5), () => {
  const _0x47250a = _0x1249dc;
  (restoreOptions(),
    document[_0x47250a(0x247)](_0x47250a(0x258))[_0x47250a(0x224)](
      _0x47250a(0x1f3),
      saveOptions,
    ),
    document[_0x47250a(0x247)](_0x47250a(0x1d3))[_0x47250a(0x224)](
      _0x47250a(0x1f3),
      () => {
        (toggleEagleSettings(), saveOptions());
      },
    ),
    document[_0x47250a(0x247)](_0x47250a(0x1d9))[_0x47250a(0x224)](
      _0x47250a(0x1f3),
      () => {
        (toggleFeishuSettings(), saveOptions());
      },
    ),
    document[_0x47250a(0x247)](_0x47250a(0x238))["addEventListener"](
      "change",
      saveOptions,
    ),
    document["getElementById"]("eagleAuthorTag")[_0x47250a(0x224)](
      _0x47250a(0x1f3),
      saveOptions,
    ),
    document["getElementById"](_0x47250a(0x20f))["addEventListener"](
      "change",
      saveOptions,
    ),
    document["getElementById"]("feishuSyncMedia")[_0x47250a(0x224)](
      _0x47250a(0x1f3),
      saveOptions,
    ));
  let _0x52c589 = -0x1;
  const _0x41f04b = document[_0x47250a(0x247)](_0x47250a(0x211)),
    _0x3185d3 = document["getElementById"](_0x47250a(0x1e4)),
    _0x33a2f1 = document[_0x47250a(0x247)]("folderModalInput"),
    _0x349c91 = document[_0x47250a(0x247)](_0x47250a(0x1e8)),
    _0x1fccea = document[_0x47250a(0x247)](_0x47250a(0x1e0));
  (document[_0x47250a(0x247)](_0x47250a(0x20c))[_0x47250a(0x224)](
    _0x47250a(0x24d),
    () => {
      const _0xdf37bb = _0x47250a;
      ((_0x52c589 = -0x1),
        (window.currentEditingFolderIndex = -0x1),
        (_0x3185d3[_0xdf37bb(0x218)] = _0xdf37bb(0x216)),
        (_0x33a2f1[_0xdf37bb(0x245)] = ""),
        _0x41f04b[_0xdf37bb(0x250)][_0xdf37bb(0x1f8)](_0xdf37bb(0x227)),
        _0x33a2f1[_0xdf37bb(0x1df)]());
    },
  ),
    _0x349c91["addEventListener"]("click", () => {
      const _0x1b8fb4 = _0x47250a,
        _0x14c3bd = _0x33a2f1[_0x1b8fb4(0x245)][_0x1b8fb4(0x244)]();
      if (!_0x14c3bd) return;
      if (_0x52c589 === -0x1) {
        if (!eagleFolders["includes"](_0x14c3bd))
          (eagleFolders["push"](_0x14c3bd),
            eagleFolders[_0x1b8fb4(0x1d7)] === 0x1 &&
              (eagleDefaultFolder = _0x14c3bd));
        else {
          alert("文件夹已存在");
          return;
        }
      } else {
        const _0x188924 = eagleFolders[_0x52c589];
        if (_0x14c3bd === _0x188924) {
          _0x41f04b[_0x1b8fb4(0x250)][_0x1b8fb4(0x1f7)](_0x1b8fb4(0x227));
          return;
        }
        if (eagleFolders["includes"](_0x14c3bd)) {
          alert("文件夹已存在");
          return;
        }
        ((eagleFolders[_0x52c589] = _0x14c3bd),
          eagleDefaultFolder === _0x188924 && (eagleDefaultFolder = _0x14c3bd));
      }
      (saveOptions(),
        (_0x52c589 = -0x1),
        (window.currentEditingFolderIndex = -0x1),
        renderFolderList(),
        _0x41f04b["classList"][_0x1b8fb4(0x1f7)]("show"));
    }),
    _0x1fccea["addEventListener"](_0x47250a(0x24d), () => {
      const _0x3753c0 = _0x47250a;
      _0x41f04b["classList"]["remove"](_0x3753c0(0x227));
    }),
    _0x41f04b[_0x47250a(0x224)](_0x47250a(0x24d), (_0x374523) => {
      const _0x2393c0 = _0x47250a;
      _0x374523[_0x2393c0(0x1d6)] === _0x41f04b &&
        _0x41f04b[_0x2393c0(0x250)][_0x2393c0(0x1f7)]("show");
    }),
    _0x33a2f1[_0x47250a(0x224)]("keypress", (_0x5baf70) => {
      const _0x35fc59 = _0x47250a;
      if (_0x5baf70[_0x35fc59(0x21f)] === _0x35fc59(0x202))
        _0x349c91["click"]();
      if (_0x5baf70[_0x35fc59(0x21f)] === _0x35fc59(0x21c))
        _0x1fccea[_0x35fc59(0x24d)]();
    }));
  let _0x84f47a = -0x1;
  const _0x3f21b8 = document["getElementById"]("feishuLinkModal"),
    _0xafcc88 = document[_0x47250a(0x247)](_0x47250a(0x20a)),
    _0x360f07 = document["getElementById"]("feishuLinkNameInput"),
    _0xbf1994 = document[_0x47250a(0x247)](_0x47250a(0x22e)),
    _0x3352c8 = document["getElementById"](_0x47250a(0x248)),
    _0x106ef6 = document[_0x47250a(0x247)](_0x47250a(0x24c)),
    _0x5d6319 = document["getElementById"]("tips"),
    _0x3b6d53 = document["getElementById"](_0x47250a(0x1ff));
  (document[_0x47250a(0x247)](_0x47250a(0x1fe))[_0x47250a(0x224)](
    "click",
    () => {
      const _0x1a3408 = _0x47250a;
      ((_0x84f47a = -0x1),
        (window["currentEditingLinkIndex"] = -0x1),
        (_0xafcc88[_0x1a3408(0x218)] = _0x1a3408(0x1f4)),
        (_0x360f07["value"] = ""),
        (_0xbf1994[_0x1a3408(0x245)] = ""),
        _0x3f21b8[_0x1a3408(0x250)][_0x1a3408(0x1f8)]("show"),
        _0x360f07[_0x1a3408(0x1df)]());
    },
  ),
    _0x3352c8["addEventListener"]("click", () => {
      const _0x3c94c4 = _0x47250a,
        _0x5241a1 = _0x360f07[_0x3c94c4(0x245)]["trim"](),
        _0x58a154 = _0xbf1994["value"][_0x3c94c4(0x244)]();
      if (!_0x5241a1 || !_0x58a154) {
        alert(_0x3c94c4(0x220));
        return;
      }
      const _0x1cfc46 =
        window[_0x3c94c4(0x1dc)] !== undefined
          ? window[_0x3c94c4(0x1dc)]
          : _0x84f47a;
      if (_0x1cfc46 === -0x1)
        !feishuLinks[_0x3c94c4(0x1d4)](
          (_0x262c88) => _0x262c88[_0x3c94c4(0x1d1)] === _0x5241a1,
        )
          ? (feishuLinks["push"]({
              name: _0x5241a1,
              link: _0x58a154,
              selected: ![],
            }),
            feishuLinks["length"] === 0x1 &&
              (feishuLinks[0x0][_0x3c94c4(0x219)] = !![]),
            chrome[_0x3c94c4(0x1fd)][_0x3c94c4(0x229)]["set"]({
              feishuLinks: feishuLinks,
            }),
            renderFeishuList(),
            _0x3f21b8[_0x3c94c4(0x250)][_0x3c94c4(0x1f7)](_0x3c94c4(0x227)))
          : alert("名称已存在");
      else {
        const _0x2dd3d1 = feishuLinks[_0x1cfc46];
        if (
          _0x2dd3d1[_0x3c94c4(0x1d1)] === _0x5241a1 &&
          _0x2dd3d1["link"] === _0x58a154
        ) {
          _0x3f21b8[_0x3c94c4(0x250)]["remove"](_0x3c94c4(0x227));
          return;
        }
        const _0x5b9633 = feishuLinks[_0x3c94c4(0x1d4)](
          (_0x43e1dd, _0x50d161) =>
            _0x50d161 !== _0x1cfc46 &&
            _0x43e1dd[_0x3c94c4(0x1d1)] === _0x5241a1,
        );
        !_0x5b9633
          ? ((feishuLinks[_0x1cfc46]["name"] = _0x5241a1),
            (feishuLinks[_0x1cfc46][_0x3c94c4(0x1f1)] = _0x58a154),
            (window[_0x3c94c4(0x1dc)] = -0x1),
            (_0x84f47a = -0x1),
            chrome[_0x3c94c4(0x1fd)]["local"]["set"]({
              feishuLinks: feishuLinks,
            }),
            renderFeishuList(),
            _0x3f21b8["classList"][_0x3c94c4(0x1f7)]("show"))
          : alert(_0x3c94c4(0x203));
      }
    }),
    _0x106ef6[_0x47250a(0x224)]("click", () => {
      const _0x97c61a = _0x47250a;
      _0x3f21b8[_0x97c61a(0x250)][_0x97c61a(0x1f7)](_0x97c61a(0x227));
    }),
    _0x3f21b8[_0x47250a(0x224)](_0x47250a(0x24d), (_0x51eb98) => {
      const _0x48e8e1 = _0x47250a;
      _0x51eb98["target"] === _0x3f21b8 &&
        _0x3f21b8[_0x48e8e1(0x250)][_0x48e8e1(0x1f7)](_0x48e8e1(0x227));
    }),
    _0x360f07[_0x47250a(0x224)]("keypress", (_0x200fc2) => {
      const _0x20e044 = _0x47250a;
      if (_0x200fc2[_0x20e044(0x21f)] === _0x20e044(0x202))
        _0xbf1994[_0x20e044(0x1df)]();
    }),
    _0xbf1994["addEventListener"](_0x47250a(0x1d0), (_0x20131a) => {
      const _0x20cef2 = _0x47250a;
      if (_0x20131a["key"] === _0x20cef2(0x202)) _0x3352c8[_0x20cef2(0x24d)]();
    }));
  const _0x617192 = document[_0x47250a(0x247)](_0x47250a(0x1cb)),
    _0x31edbf = document["getElementById"](_0x47250a(0x1da));
  _0x617192 &&
    _0x31edbf &&
    (_0x617192["addEventListener"](_0x47250a(0x24d), (_0x355f47) => {
      const _0x33501a = _0x47250a;
      (_0x355f47[_0x33501a(0x23c)](),
        _0x31edbf[_0x33501a(0x250)]["add"]("show"));
    }),
    _0x31edbf["addEventListener"]("click", () => {
      const _0x33f656 = _0x47250a;
      _0x31edbf["classList"][_0x33f656(0x1f7)](_0x33f656(0x227));
    }));
  const _0x55d205 = document[_0x47250a(0x247)](_0x47250a(0x20d)),
    _0x282e6a = document[_0x47250a(0x247)](_0x47250a(0x1de)),
    _0x3d4d85 = document["getElementById"](_0x47250a(0x1f0)),
    _0x40785e = document["getElementById"]("cancelEagleTokenBtn");
  _0x55d205 &&
    _0x55d205[_0x47250a(0x224)]("click", () => {
      const _0xeede56 = _0x47250a;
      chrome[_0xeede56(0x1fd)][_0xeede56(0x229)][_0xeede56(0x255)](
        [_0xeede56(0x1f2)],
        (_0x53d982) => {
          const _0x1af5b5 = _0xeede56;
          ((document[_0x1af5b5(0x247)](_0x1af5b5(0x232))[_0x1af5b5(0x245)] =
            _0x53d982[_0x1af5b5(0x1f2)] || ""),
            _0x282e6a[_0x1af5b5(0x250)][_0x1af5b5(0x1f8)](_0x1af5b5(0x227)));
        },
      );
    });
  _0x3d4d85 &&
    _0x3d4d85[_0x47250a(0x224)](_0x47250a(0x24d), () => {
      const _0x241215 = _0x47250a,
        _0x43c48a =
          document[_0x241215(0x247)]("eagleTokenInput")[_0x241215(0x245)][
            "trim"
          ]();
      chrome["storage"][_0x241215(0x229)][_0x241215(0x1ec)](
        { eagleToken: _0x43c48a },
        () => {
          const _0x427b74 = _0x241215;
          (updateEagleTokenDisplay(_0x43c48a),
            _0x282e6a[_0x427b74(0x250)]["remove"](_0x427b74(0x227)));
        },
      );
    });
  _0x40785e &&
    _0x40785e["addEventListener"](_0x47250a(0x24d), () => {
      const _0xc90e90 = _0x47250a;
      _0x282e6a[_0xc90e90(0x250)][_0xc90e90(0x1f7)](_0xc90e90(0x227));
    });
  _0x282e6a &&
    _0x282e6a["addEventListener"](_0x47250a(0x24d), (_0xb34d27) => {
      const _0x9f1773 = _0x47250a;
      _0xb34d27["target"] === _0x282e6a &&
        _0x282e6a["classList"]["remove"](_0x9f1773(0x227));
    });
  const _0x56cf2c = document[_0x47250a(0x247)]("editFeishuCredsBtn"),
    _0x7785bc = document[_0x47250a(0x247)]("feishuCredsModal"),
    _0x4f7ccf = document[_0x47250a(0x247)](_0x47250a(0x23a)),
    _0x16702a = document[_0x47250a(0x247)]("cancelFeishuCredsBtn"),
    _0x14a543 = document[_0x47250a(0x247)](_0x47250a(0x21b)),
    _0x4e5d3f = document[_0x47250a(0x247)](_0x47250a(0x204));
  _0x56cf2c &&
    _0x56cf2c[_0x47250a(0x224)](_0x47250a(0x24d), () => {
      const _0x113ef5 = _0x47250a;
      chrome[_0x113ef5(0x1fd)][_0x113ef5(0x229)][_0x113ef5(0x255)](
        [_0x113ef5(0x249), _0x113ef5(0x237)],
        (_0x1c146b) => {
          const _0x2fd8ed = _0x113ef5;
          ((document[_0x2fd8ed(0x247)](_0x2fd8ed(0x207))[_0x2fd8ed(0x245)] =
            _0x1c146b[_0x2fd8ed(0x249)] || ""),
            (document[_0x2fd8ed(0x247)]("feishuAppSecretInput")[
              _0x2fd8ed(0x245)
            ] = _0x1c146b["feishuAppSecret"] || ""),
            _0x7785bc[_0x2fd8ed(0x250)][_0x2fd8ed(0x1f8)](_0x2fd8ed(0x227)));
        },
      );
    });
  _0x4f7ccf &&
    _0x4f7ccf[_0x47250a(0x224)](_0x47250a(0x24d), () => {
      const _0x53a0fb = _0x47250a,
        _0x347271 =
          document[_0x53a0fb(0x247)]("feishuAppIdInput")[_0x53a0fb(0x245)][
            _0x53a0fb(0x244)
          ](),
        _0x99a796 = document[_0x53a0fb(0x247)](_0x53a0fb(0x243))[
          _0x53a0fb(0x245)
        ]["trim"]();
      chrome["storage"][_0x53a0fb(0x229)][_0x53a0fb(0x1ec)](
        { feishuAppId: _0x347271, feishuAppSecret: _0x99a796 },
        () => {
          const _0x3b9efc = _0x53a0fb;
          (updateFeishuCredsDisplay(_0x347271, _0x99a796),
            _0x7785bc[_0x3b9efc(0x250)][_0x3b9efc(0x1f7)]("show"));
        },
      );
    });
  _0x16702a &&
    _0x16702a[_0x47250a(0x224)]("click", () => {
      const _0x454e8d = _0x47250a;
      _0x7785bc[_0x454e8d(0x250)][_0x454e8d(0x1f7)](_0x454e8d(0x227));
    });
  _0x7785bc &&
    _0x7785bc[_0x47250a(0x224)](_0x47250a(0x24d), (_0x338161) => {
      const _0x490657 = _0x47250a;
      _0x338161["target"] === _0x7785bc &&
        _0x7785bc[_0x490657(0x250)]["remove"]("show");
    });
  _0x14a543 &&
    _0x14a543[_0x47250a(0x224)](_0x47250a(0x24d), () => {
      const _0x3c6ed9 = _0x47250a;
      chrome[_0x3c6ed9(0x1fd)][_0x3c6ed9(0x229)][_0x3c6ed9(0x255)](
        ["feishuAppId"],
        (_0x237d97) => {
          const _0xbcc423 = _0x3c6ed9;
          !_0x237d97[_0xbcc423(0x249)]
            ? showErr(_0xbcc423(0x22d))
            : window[_0xbcc423(0x20e)](
                _0xbcc423(0x201) +
                  _0x237d97[_0xbcc423(0x249)] +
                  _0xbcc423(0x1f6),
                _0xbcc423(0x1e3),
              );
        },
      );
    });
  _0x4e5d3f &&
    _0x4e5d3f[_0x47250a(0x224)](_0x47250a(0x24d), () => {
      const _0x5b5581 = _0x47250a;
      _0x5d6319[_0x5b5581(0x250)][_0x5b5581(0x1f7)]("show");
    });
  const _0x3e3bf9 = document[_0x47250a(0x247)](_0x47250a(0x205)),
    _0x5b7731 = document[_0x47250a(0x247)](_0x47250a(0x1ed));
  (_0x3e3bf9 &&
    _0x5b7731 &&
    (_0x3e3bf9["addEventListener"](_0x47250a(0x24d), (_0x21556f) => {
      const _0x4a27e9 = _0x47250a;
      (_0x21556f["preventDefault"](),
        _0x5b7731[_0x4a27e9(0x250)]["add"](_0x4a27e9(0x227)));
    }),
    _0x5b7731["addEventListener"](_0x47250a(0x24d), (_0x566da8) => {
      const _0x397743 = _0x47250a;
      _0x566da8[_0x397743(0x1d6)] === _0x5b7731 &&
        _0x5b7731["classList"][_0x397743(0x1f7)](_0x397743(0x227));
    })),
    document[_0x47250a(0x224)](_0x47250a(0x24d), (_0x22b096) => {
      const _0x25af40 = _0x47250a;
      !_0x22b096[_0x25af40(0x1d6)]["closest"](_0x25af40(0x24f)) &&
        (document["querySelectorAll"](".dropdown-menu.show")["forEach"](
          (_0x4d5961) => {
            const _0x514ee5 = _0x25af40;
            _0x4d5961[_0x514ee5(0x250)]["remove"](_0x514ee5(0x227));
          },
        ),
        document[_0x25af40(0x240)](_0x25af40(0x23e))[_0x25af40(0x231)](
          (_0x18be49) => {
            const _0x5b442b = _0x25af40;
            _0x18be49[_0x5b442b(0x250)]["remove"](_0x5b442b(0x200));
          },
        ));
    }));
});
function _0x64c9(_0x257a2a, _0x36e7c7) {
  const _0x37c9b5 = _0x37c9();
  return (
    (_0x64c9 = function (_0x64c996, _0x484682) {
      _0x64c996 = _0x64c996 - 0x1ca;
      let _0x1b8b73 = _0x37c9b5[_0x64c996];
      return _0x1b8b73;
    }),
    _0x64c9(_0x257a2a, _0x36e7c7)
  );
}
function showErr(_0x3e0d9c) {
  const _0xb7099b = _0x1249dc,
    _0x4daa05 = document["getElementById"]("tipsMsg"),
    _0x10d734 = document["getElementById"]("tips");
  _0x4daa05 && (_0x4daa05[_0xb7099b(0x218)] = _0x3e0d9c);
  _0x10d734 && _0x10d734[_0xb7099b(0x250)][_0xb7099b(0x1f8)](_0xb7099b(0x227));
}
function debounce(_0x823513, _0x43c786) {
  let _0x576dc4;
  return function _0x48fd32(..._0x25f86b) {
    const _0x31eb4f = () => {
      (clearTimeout(_0x576dc4), _0x823513(..._0x25f86b));
    };
    (clearTimeout(_0x576dc4), (_0x576dc4 = setTimeout(_0x31eb4f, _0x43c786)));
  };
}
const saveOptions = () => {
    const _0x3756f1 = _0x1249dc,
      _0xbd6d4c = document["getElementById"](_0x3756f1(0x258))["checked"],
      _0x83a90e = document[_0x3756f1(0x247)](_0x3756f1(0x1d3))["checked"],
      _0x15f481 = document[_0x3756f1(0x247)](_0x3756f1(0x1d9))["checked"],
      _0x55c5f8 = document[_0x3756f1(0x247)](_0x3756f1(0x238))[
        _0x3756f1(0x23f)
      ],
      _0x5773e8 = document[_0x3756f1(0x247)](_0x3756f1(0x1ef))[
        _0x3756f1(0x23f)
      ],
      _0x1da6f0 = document["getElementById"](_0x3756f1(0x20f))["checked"],
      _0x12e084 = _0x1da6f0 ? _0x3756f1(0x23b) : _0x3756f1(0x24a),
      _0xd9566f =
        document[_0x3756f1(0x247)]("feishuSyncMedia")[_0x3756f1(0x23f)],
      _0x3a1e08 = document[_0x3756f1(0x20b)](_0x3756f1(0x236));
    (_0x3a1e08 && (eagleDefaultFolder = _0x3a1e08["value"]),
      chrome[_0x3756f1(0x1fd)][_0x3756f1(0x229)][_0x3756f1(0x1ec)]({
        showLocalBtn: _0xbd6d4c,
        showEagleBtn: _0x83a90e,
        showFeishuBtn: _0x15f481,
        eagleAutoTag: _0x55c5f8,
        eagleAuthorTag: _0x5773e8,
        eagleCreateFolder: _0x1da6f0,
        eagleImportMode: _0x12e084,
        eagleFolders: eagleFolders,
        eagleDefaultFolder: eagleDefaultFolder,
        feishuSyncMedia: _0xd9566f,
      }));
  },
  restoreOptions = () => {
    const _0x4e801c = _0x1249dc;
    chrome["storage"][_0x4e801c(0x229)][_0x4e801c(0x255)](
      {
        downloadMode: "local",
        eagleToken: "",
        eagleAutoTag: !![],
        eagleAuthorTag: ![],
        eagleCreateFolder: ![],
        eagleImportMode: "direct",
        eagleFolders: [],
        eagleDefaultFolder: "",
        feishuLink: "",
        feishuLinks: [],
        feishuDefaultLink: "",
        feishuAppId: "",
        feishuAppSecret: "",
        showLocalBtn: !![],
        showEagleBtn: ![],
        showFeishuBtn: ![],
        feishuSyncMedia: ![],
      },
      (_0x27929d) => {
        const _0xe1d2a4 = _0x4e801c;
        (updateEagleTokenDisplay(_0x27929d[_0xe1d2a4(0x1f2)]),
          updateFeishuCredsDisplay(
            _0x27929d[_0xe1d2a4(0x249)],
            _0x27929d[_0xe1d2a4(0x237)],
          ),
          (document["getElementById"]("eagleAutoTag")[_0xe1d2a4(0x23f)] =
            _0x27929d[_0xe1d2a4(0x238)]),
          (document[_0xe1d2a4(0x247)](_0xe1d2a4(0x1ef))["checked"] =
            _0x27929d[_0xe1d2a4(0x1ef)]),
          (document[_0xe1d2a4(0x247)]("eagleCreateFolder")["checked"] =
            _0x27929d[_0xe1d2a4(0x20f)] ||
            _0x27929d[_0xe1d2a4(0x241)] === _0xe1d2a4(0x23b)),
          (document[_0xe1d2a4(0x247)](_0xe1d2a4(0x256))[_0xe1d2a4(0x23f)] =
            _0x27929d["feishuSyncMedia"]),
          (eagleFolders = _0x27929d[_0xe1d2a4(0x1cc)]),
          (eagleDefaultFolder = _0x27929d["eagleDefaultFolder"]),
          renderFolderList(),
          (feishuLinks = _0x27929d[_0xe1d2a4(0x22a)]),
          (feishuDefaultLink = _0x27929d[_0xe1d2a4(0x1ce)]),
          (feishuSyncMedia = _0x27929d["feishuSyncMedia"]));
        _0x27929d[_0xe1d2a4(0x1db)] &&
          feishuLinks[_0xe1d2a4(0x1d7)] === 0x0 &&
          (feishuLinks["push"]({
            name: "默认表格",
            link: _0x27929d["feishuLink"],
            selected: !![],
          }),
          chrome["storage"][_0xe1d2a4(0x229)][_0xe1d2a4(0x1f7)]("feishuLink"),
          chrome[_0xe1d2a4(0x1fd)]["local"][_0xe1d2a4(0x1ec)]({
            feishuLinks: feishuLinks,
          }));
        feishuLinks[_0xe1d2a4(0x1d7)] > 0x0 &&
          !feishuLinks[_0xe1d2a4(0x1d4)](
            (_0x5a6100) => _0x5a6100["selected"],
          ) &&
          (feishuDefaultLink
            ? (feishuLinks[_0xe1d2a4(0x231)]((_0x1adbcd) => {
                const _0x1aee55 = _0xe1d2a4;
                _0x1adbcd[_0x1aee55(0x1f1)] === feishuDefaultLink
                  ? (_0x1adbcd[_0x1aee55(0x219)] = !![])
                  : (_0x1adbcd[_0x1aee55(0x219)] = ![]);
              }),
              chrome[_0xe1d2a4(0x1fd)][_0xe1d2a4(0x229)][_0xe1d2a4(0x1f7)](
                _0xe1d2a4(0x1ce),
              ))
            : (feishuLinks[0x0][_0xe1d2a4(0x219)] = !![]),
          chrome[_0xe1d2a4(0x1fd)]["local"][_0xe1d2a4(0x1ec)]({
            feishuLinks: feishuLinks,
          }));
        (renderFeishuList(),
          (document[_0xe1d2a4(0x247)]("showLocalBtn")[_0xe1d2a4(0x23f)] =
            _0x27929d[_0xe1d2a4(0x258)]),
          (document[_0xe1d2a4(0x247)](_0xe1d2a4(0x1d3))["checked"] =
            _0x27929d[_0xe1d2a4(0x1d3)]),
          (document["getElementById"]("showFeishuBtn")[_0xe1d2a4(0x23f)] =
            _0x27929d[_0xe1d2a4(0x1d9)]));
        if (
          _0x27929d["downloadMode"] === "eagle" &&
          _0x27929d[_0xe1d2a4(0x1d3)] === undefined
        )
          document[_0xe1d2a4(0x247)](_0xe1d2a4(0x1d3))["checked"] = !![];
        else
          _0x27929d[_0xe1d2a4(0x230)] === _0xe1d2a4(0x239) &&
            _0x27929d[_0xe1d2a4(0x1d9)] === undefined &&
            (document[_0xe1d2a4(0x247)](_0xe1d2a4(0x1d9))[_0xe1d2a4(0x23f)] =
              !![]);
        (toggleEagleSettings(), toggleFeishuSettings());
      },
    );
  },
  showFeishuInput = () => {
    const _0x498eef = _0x1249dc;
    ((document[_0x498eef(0x247)](_0x498eef(0x1f9))[_0x498eef(0x23d)][
      _0x498eef(0x225)
    ] = _0x498eef(0x253)),
      (document["getElementById"](_0x498eef(0x1fe))[_0x498eef(0x23d)][
        _0x498eef(0x225)
      ] = "none"),
      document[_0x498eef(0x247)](_0x498eef(0x233))[_0x498eef(0x1df)]());
  },
  hideFeishuInput = () => {
    const _0x107388 = _0x1249dc;
    ((document[_0x107388(0x247)](_0x107388(0x1f9))[_0x107388(0x23d)][
      _0x107388(0x225)
    ] = _0x107388(0x21d)),
      (document[_0x107388(0x247)](_0x107388(0x1fe))["style"]["display"] =
        _0x107388(0x253)),
      (document[_0x107388(0x247)](_0x107388(0x233))[_0x107388(0x245)] = ""),
      (document[_0x107388(0x247)](_0x107388(0x1cf))[_0x107388(0x245)] = ""));
  },
  showFolderInput = () => {
    const _0x4451b5 = _0x1249dc;
    ((document[_0x4451b5(0x247)](_0x4451b5(0x22b))[_0x4451b5(0x23d)][
      _0x4451b5(0x225)
    ] = _0x4451b5(0x253)),
      (document[_0x4451b5(0x247)](_0x4451b5(0x20c))[_0x4451b5(0x23d)][
        _0x4451b5(0x225)
      ] = _0x4451b5(0x21d)),
      document[_0x4451b5(0x247)](_0x4451b5(0x215))[_0x4451b5(0x1df)]());
  },
  hideFolderInput = () => {
    const _0x52c8e9 = _0x1249dc;
    ((document["getElementById"]("addFolderContainer")[_0x52c8e9(0x23d)][
      _0x52c8e9(0x225)
    ] = _0x52c8e9(0x21d)),
      (document[_0x52c8e9(0x247)](_0x52c8e9(0x20c))["style"][_0x52c8e9(0x225)] =
        _0x52c8e9(0x253)),
      (document[_0x52c8e9(0x247)](_0x52c8e9(0x215))[_0x52c8e9(0x245)] = ""));
  },
  addFolder = () => {
    const _0x3c9d4a = _0x1249dc,
      _0x31246c = document[_0x3c9d4a(0x247)](_0x3c9d4a(0x215)),
      _0x29c3bf = _0x31246c[_0x3c9d4a(0x245)][_0x3c9d4a(0x244)]();
    _0x29c3bf &&
      !eagleFolders[_0x3c9d4a(0x1fa)](_0x29c3bf) &&
      (eagleFolders[_0x3c9d4a(0x246)](_0x29c3bf),
      eagleFolders[_0x3c9d4a(0x1d7)] === 0x1 &&
        (eagleDefaultFolder = _0x29c3bf),
      renderFolderList(),
      saveOptions(),
      hideFolderInput());
  },
  removeFolder = (_0x5e84c5) => {
    ((eagleFolders = eagleFolders["filter"](
      (_0x50852a) => _0x50852a !== _0x5e84c5,
    )),
      eagleDefaultFolder === _0x5e84c5 &&
        (eagleDefaultFolder =
          eagleFolders["length"] > 0x0 ? eagleFolders[0x0] : ""),
      renderFolderList(),
      saveOptions());
  },
  renderFolderList = () => {
    const _0x58c7a8 = _0x1249dc,
      _0x3b578b = document["getElementById"](_0x58c7a8(0x1d5));
    _0x3b578b[_0x58c7a8(0x257)] = "";
    const _0x58107e = document[_0x58c7a8(0x247)](_0x58c7a8(0x252)),
      _0x1f6489 = _0x58107e["content"][_0x58c7a8(0x1dd)](!![]),
      _0x29d2c9 = _0x1f6489[_0x58c7a8(0x20b)](_0x58c7a8(0x234)),
      _0x4f44f0 = _0x1f6489[_0x58c7a8(0x20b)](_0x58c7a8(0x209)),
      _0x767080 = _0x1f6489[_0x58c7a8(0x20b)](".list-item-actions");
    ((_0x29d2c9[_0x58c7a8(0x245)] = ""),
      (_0x29d2c9[_0x58c7a8(0x23f)] = eagleDefaultFolder === ""),
      (_0x29d2c9[_0x58c7a8(0x210)] = () => {
        ((eagleDefaultFolder = ""), saveOptions());
      }),
      (_0x4f44f0["textContent"] = _0x58c7a8(0x1ca)),
      (_0x4f44f0[_0x58c7a8(0x23d)]["color"] = _0x58c7a8(0x1e1)),
      (_0x767080[_0x58c7a8(0x23d)][_0x58c7a8(0x225)] = _0x58c7a8(0x21d)),
      _0x3b578b[_0x58c7a8(0x1e9)](_0x1f6489),
      eagleFolders[_0x58c7a8(0x1d7)] > 0x0 &&
        eagleFolders[_0x58c7a8(0x231)]((_0x23d964, _0x393d87) => {
          const _0x5dfd4a = _0x58c7a8,
            _0xf7f4cd = _0x58107e[_0x5dfd4a(0x222)][_0x5dfd4a(0x1dd)](!![]),
            _0x188f5d = _0xf7f4cd[_0x5dfd4a(0x20b)](_0x5dfd4a(0x234)),
            _0x5997ca = _0xf7f4cd[_0x5dfd4a(0x20b)](".folder-name"),
            _0x1f3de5 = _0xf7f4cd["querySelector"](_0x5dfd4a(0x24e)),
            _0x3b468a = _0xf7f4cd[_0x5dfd4a(0x20b)](".delete-folder");
          ((_0x188f5d["value"] = _0x23d964),
            (_0x188f5d["checked"] = _0x23d964 === eagleDefaultFolder),
            (_0x188f5d[_0x5dfd4a(0x210)] = () => {
              ((eagleDefaultFolder = _0x23d964), saveOptions());
            }),
            (_0x5997ca[_0x5dfd4a(0x218)] = _0x23d964),
            (_0x5997ca[_0x5dfd4a(0x254)] = _0x23d964),
            (_0x1f3de5["onclick"] = (_0x2368a5) => {
              const _0x49c1f2 = _0x5dfd4a;
              (_0x2368a5["stopPropagation"](),
                (_0x52c589 = _0x393d87),
                (window.currentEditingFolderIndex = _0x393d87),
                (_0x3185d3["textContent"] = _0x49c1f2(0x1cd)),
                (_0x33a2f1[_0x49c1f2(0x245)] = _0x23d964),
                _0x41f04b["classList"][_0x49c1f2(0x1f8)]("show"),
                _0x33a2f1[_0x49c1f2(0x1df)](),
                _0x33a2f1["select"]());
            }),
            (_0x3b468a["onclick"] = () => removeFolder(_0x23d964)),
            _0x3b578b[_0x5dfd4a(0x1e9)](_0xf7f4cd));
        }));
  },
  addFeishuLink = () => {
    const _0x2d9183 = _0x1249dc,
      _0x199887 = document[_0x2d9183(0x247)](_0x2d9183(0x233)),
      _0xf12ffa = document["getElementById"](_0x2d9183(0x1cf)),
      _0x461e9 = _0x199887["value"][_0x2d9183(0x244)](),
      _0x5334fc = _0xf12ffa[_0x2d9183(0x245)][_0x2d9183(0x244)]();
    if (_0x461e9 && _0x5334fc) {
      if (
        feishuLinks["some"](
          (_0x1ff03d) => _0x1ff03d[_0x2d9183(0x1d1)] === _0x461e9,
        )
      ) {
        alert(_0x2d9183(0x203));
        return;
      }
      (feishuLinks[_0x2d9183(0x246)]({
        name: _0x461e9,
        link: _0x5334fc,
        selected: ![],
      }),
        feishuLinks[_0x2d9183(0x1d7)] === 0x1 &&
          (feishuLinks[0x0][_0x2d9183(0x219)] = !![]),
        renderFeishuList(),
        chrome["storage"]["local"][_0x2d9183(0x1ec)]({
          feishuLinks: feishuLinks,
        }),
        hideFeishuInput());
    } else alert(_0x2d9183(0x220));
  },
  removeFeishuLink = (_0x2f9834) => {
    const _0x475fd4 = _0x1249dc;
    ((feishuLinks = feishuLinks["filter"](
      (_0x401ef0) => _0x401ef0[_0x475fd4(0x1f1)] !== _0x2f9834,
    )),
      feishuLinks["length"] > 0x0 &&
        !feishuLinks["some"]((_0x41715a) => _0x41715a[_0x475fd4(0x219)]) &&
        (feishuLinks[0x0][_0x475fd4(0x219)] = !![]),
      renderFeishuList(),
      chrome[_0x475fd4(0x1fd)][_0x475fd4(0x229)][_0x475fd4(0x1ec)]({
        feishuLinks: feishuLinks,
      }));
  },
  renderFeishuList = () => {
    const _0x18e5c1 = _0x1249dc,
      _0x3c1a55 = document["getElementById"]("feishuList");
    _0x3c1a55["innerHTML"] = "";
    if (feishuLinks[_0x18e5c1(0x1d7)] === 0x0) {
      _0x3c1a55[_0x18e5c1(0x257)] = _0x18e5c1(0x1ea);
      return;
    }
    const _0x16effc = document["getElementById"](_0x18e5c1(0x251));
    feishuLinks[_0x18e5c1(0x231)]((_0x269282, _0x1e12b0) => {
      const _0x4e63c2 = _0x18e5c1,
        _0x4fa4b3 = _0x16effc[_0x4e63c2(0x222)][_0x4e63c2(0x1dd)](!![]),
        _0xc79c01 = _0x4fa4b3[_0x4e63c2(0x20b)](_0x4e63c2(0x1d8)),
        _0x3b3e24 = _0x4fa4b3["querySelector"](_0x4e63c2(0x235)),
        _0x19baeb = _0x4fa4b3["querySelector"](_0x4e63c2(0x22c)),
        _0x19e18d = _0x4fa4b3["querySelector"](_0x4e63c2(0x221)),
        _0x9d1c26 = _0x4fa4b3[_0x4e63c2(0x20b)](_0x4e63c2(0x1e5)),
        _0x48dc49 = _0x4fa4b3["querySelector"](_0x4e63c2(0x217)),
        _0x31b051 = _0x4fa4b3["querySelector"](".open-feishu"),
        _0x6e778a = _0x4fa4b3[_0x4e63c2(0x20b)](_0x4e63c2(0x1eb));
      ((_0xc79c01[_0x4e63c2(0x23f)] = _0x269282[_0x4e63c2(0x219)]),
        (_0xc79c01[_0x4e63c2(0x210)] = () => {
          const _0x577120 = _0x4e63c2;
          (feishuLinks["forEach"](
            (_0x148c53) => (_0x148c53[_0x577120(0x219)] = ![]),
          ),
            (_0x269282[_0x577120(0x219)] = !![]),
            chrome["storage"][_0x577120(0x229)][_0x577120(0x1ec)]({
              feishuLinks: feishuLinks,
            }));
        }),
        (_0x3b3e24["textContent"] = _0x269282[_0x4e63c2(0x1d1)]),
        (_0x19baeb[_0x4e63c2(0x218)] = _0x269282[_0x4e63c2(0x1f1)]),
        (_0x19baeb["title"] = _0x269282["link"]),
        (_0x19e18d[_0x4e63c2(0x210)] = (_0x5bb7cf) => {
          const _0x4ce4d2 = _0x4e63c2;
          (_0x5bb7cf["stopPropagation"](),
            document[_0x4ce4d2(0x240)](_0x4ce4d2(0x24b))["forEach"](
              (_0xe23f3) => {
                const _0x1d65b5 = _0x4ce4d2;
                if (_0xe23f3 !== _0x9d1c26)
                  _0xe23f3[_0x1d65b5(0x250)]["remove"](_0x1d65b5(0x227));
              },
            ),
            document[_0x4ce4d2(0x240)](_0x4ce4d2(0x23e))[_0x4ce4d2(0x231)](
              (_0x55ac3a) => {
                const _0x23c7cd = _0x4ce4d2;
                if (_0x55ac3a !== _0x19e18d)
                  _0x55ac3a[_0x23c7cd(0x250)]["remove"](_0x23c7cd(0x200));
              },
            ),
            _0x9d1c26[_0x4ce4d2(0x250)][_0x4ce4d2(0x213)](_0x4ce4d2(0x227)),
            _0x19e18d[_0x4ce4d2(0x250)][_0x4ce4d2(0x213)](_0x4ce4d2(0x200)));
        }),
        (_0x48dc49[_0x4e63c2(0x210)] = (_0x4850b3) => {
          const _0x53f13f = _0x4e63c2;
          (_0x4850b3[_0x53f13f(0x212)](),
            _0x9d1c26["classList"][_0x53f13f(0x1f7)](_0x53f13f(0x227)),
            _0x19e18d[_0x53f13f(0x250)][_0x53f13f(0x1f7)](_0x53f13f(0x200)),
            (_0x84f47a = _0x1e12b0),
            (window["currentEditingLinkIndex"] = _0x1e12b0),
            (_0xafcc88[_0x53f13f(0x218)] = "编辑表格链接"),
            (_0x360f07[_0x53f13f(0x245)] = _0x269282[_0x53f13f(0x1d1)]),
            (_0xbf1994[_0x53f13f(0x245)] = _0x269282["link"]),
            _0x3f21b8[_0x53f13f(0x250)]["add"](_0x53f13f(0x227)),
            _0x360f07[_0x53f13f(0x1df)](),
            _0x360f07[_0x53f13f(0x208)]());
        }),
        (_0x31b051[_0x4e63c2(0x210)] = (_0x5195f8) => {
          const _0xf80d04 = _0x4e63c2;
          (_0x5195f8[_0xf80d04(0x212)](),
            _0x9d1c26[_0xf80d04(0x250)][_0xf80d04(0x1f7)](_0xf80d04(0x227)),
            _0x19e18d["classList"][_0xf80d04(0x1f7)](_0xf80d04(0x200)),
            window[_0xf80d04(0x20e)](
              _0x269282[_0xf80d04(0x1f1)],
              _0xf80d04(0x1e3),
            ));
        }),
        (_0x6e778a[_0x4e63c2(0x210)] = (_0x45ef52) => {
          const _0x25c2a0 = _0x4e63c2;
          (_0x45ef52[_0x25c2a0(0x212)](),
            _0x9d1c26[_0x25c2a0(0x250)][_0x25c2a0(0x1f7)]("show"),
            _0x19e18d[_0x25c2a0(0x250)]["remove"](_0x25c2a0(0x200)),
            removeFeishuLink(_0x269282[_0x25c2a0(0x1f1)]));
        }),
        _0x3c1a55[_0x4e63c2(0x1e9)](_0x4fa4b3));
    });
  },
  toggleEagleSettings = () => {
    const _0x4b8a04 = _0x1249dc,
      _0x210244 = document["getElementById"](_0x4b8a04(0x1d3))[
        _0x4b8a04(0x23f)
      ],
      _0x349009 = document[_0x4b8a04(0x247)](_0x4b8a04(0x1e7));
    _0x210244
      ? _0x349009[_0x4b8a04(0x250)][_0x4b8a04(0x1f8)](_0x4b8a04(0x200))
      : _0x349009[_0x4b8a04(0x250)][_0x4b8a04(0x1f7)](_0x4b8a04(0x200));
  },
  toggleFeishuSettings = () => {
    const _0x1a97d1 = _0x1249dc,
      _0x394f98 = document[_0x1a97d1(0x247)](_0x1a97d1(0x1d9))[
        _0x1a97d1(0x23f)
      ],
      _0x1a4352 = document[_0x1a97d1(0x247)](_0x1a97d1(0x242));
    _0x394f98
      ? _0x1a4352[_0x1a97d1(0x250)][_0x1a97d1(0x1f8)]("active")
      : _0x1a4352["classList"][_0x1a97d1(0x1f7)]("active");
  };
function maskToken(_0xdc7657) {
  const _0x157e7f = _0x1249dc;
  if (!_0xdc7657) return "未设置";
  if (_0xdc7657["length"] <= 0x8) return "••••••••";
  return (
    _0xdc7657["substring"](0x0, 0x4) +
    _0x157e7f(0x1e2) +
    _0xdc7657["substring"](_0xdc7657[_0x157e7f(0x1d7)] - 0x4)
  );
}
function updateEagleTokenDisplay(_0x3e63da) {
  const _0x15e302 = _0x1249dc,
    _0x1b49ae = document["getElementById"]("eagleTokenDisplay");
  _0x1b49ae &&
    ((_0x1b49ae[_0x15e302(0x218)] = maskToken(_0x3e63da)),
    !_0x3e63da
      ? _0x1b49ae[_0x15e302(0x250)][_0x15e302(0x1f8)](_0x15e302(0x1d2))
      : _0x1b49ae[_0x15e302(0x250)][_0x15e302(0x1f7)](_0x15e302(0x1d2)));
}
function updateFeishuCredsDisplay(_0x2abbff, _0x7b7326) {
  const _0x5e4ad2 = _0x1249dc,
    _0x1964af = document[_0x5e4ad2(0x247)](_0x5e4ad2(0x1fc));
  _0x1964af &&
    ((_0x1964af["textContent"] = _0x2abbff || _0x5e4ad2(0x21e)),
    !_0x2abbff
      ? _0x1964af[_0x5e4ad2(0x250)][_0x5e4ad2(0x1f8)]("credential-empty")
      : _0x1964af[_0x5e4ad2(0x250)][_0x5e4ad2(0x1f7)](_0x5e4ad2(0x1d2)));
}
