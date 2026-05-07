sap.ui.define(
    ['sap/fe/core/PageController'],
    function (PageController) {
        'use strict';

        return PageController.extend('chatbotmain.ext.view.Main', {

            _config: {
                servers:   ["BSD", "CD4", "DEV"],
                modules:   ["HR", "FI", "MM"],
                actions:   ["SORT", "GETALL", "FILTER"],
                variables: ["PERNR", "NACHN", "VORNA", "PLANS", "ORGEH", "WERKS", "BUKRS", "KOSTL"]
            },

            _state: {
                step:         1,
                Server:       "BSD",
                ModuleName:   "HR",
                Action:       "GETALL",
                VariableName: "PERNR",
                InputValue:   ""
            },

            // ── Table column definitions ──────────────────────────────
            _columns: [
               { key: "pernr", label: "Pers. No"    },
    { key: "ename", label: "Full Name"   },
    { key: "endda", label: "End Date"   },
    { key: "begda", label: "Start Date"  },
    { key: "bukrs", label: "Comp. Code"    },
    { key: "uname", label: "Changed by"    },
    { key: "btrtl", label: "Sub Area"   },
    { key: "abkrs", label: "PArea"         },
    { key: "werks", label: "Pers. Area"  },
    { key: "btrtl", label: "Sub Area"    },
    { key: "persg", label: "Emp. Group"  },
    { key: "persk", label: "Emp. SGroup" },
    { key: "kostl", label: "Cost Center" }
            ],

            onInit: function () {
                var that = this;
                setTimeout(function () { that._injectUI(); }, 300);
            },

            _injectUI: function () {
                var oStyle = document.createElement("style");
                oStyle.textContent = [
                    "@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Syne:wght@400;700;800&display=swap');",
                    "* { box-sizing: border-box; margin: 0; padding: 0; }",
                    ".socar-chat-root { display: flex; flex-direction: column; height: 100vh; background: #0a0e1a; font-family: 'Syne', sans-serif; overflow: hidden; }",

                    // Header
                    ".socar-header { display: flex; align-items: center; gap: 14px; padding: 16px 28px; background: linear-gradient(135deg, #0d1526 0%, #111c35 100%); border-bottom: 1px solid rgba(255,140,0,0.25); flex-shrink: 0; }",
                    ".socar-logo { width: 38px; height: 38px; background: linear-gradient(135deg, #ff8c00, #e65c00); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; color: #fff; box-shadow: 0 0 18px rgba(255,140,0,0.4); flex-shrink: 0; }",
                    ".socar-header-text h1 { font-size: 17px; font-weight: 800; color: #fff; }",
                    ".socar-header-text p { font-size: 11px; color: rgba(255,255,255,0.4); font-family: 'JetBrains Mono', monospace; margin-top: 2px; }",
                    ".socar-status { margin-left: auto; display: flex; align-items: center; gap: 7px; font-size: 11px; color: rgba(255,255,255,0.45); font-family: 'JetBrains Mono', monospace; }",
                    ".socar-status-dot { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px #22c55e; animation: pulse 2s infinite; }",
                    "@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }",

                    // Messages
                    ".socar-messages { flex: 1; overflow-y: auto; padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; scroll-behavior: smooth; }",
                    ".socar-messages::-webkit-scrollbar { width: 4px; }",
                    ".socar-messages::-webkit-scrollbar-thumb { background: rgba(255,140,0,0.3); border-radius: 4px; }",

                    // Message rows
                    ".msg-row { display: flex; align-items: flex-start; gap: 10px; animation: msgIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both; }",
                    ".msg-row.user { flex-direction: row-reverse; }",
                    "@keyframes msgIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }",
                    ".msg-avatar { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; margin-top: 2px; }",
                    ".msg-avatar.bot { background: linear-gradient(135deg, #ff8c00, #e65c00); color: white; box-shadow: 0 0 10px rgba(255,140,0,0.3); }",
                    ".msg-avatar.user { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.6); border: 1px solid rgba(255,255,255,0.1); }",
                    ".msg-bubble { max-width: 85%; padding: 10px 14px; border-radius: 14px; font-size: 13px; line-height: 1.6; }",
                    ".msg-bubble.bot { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.88); border-top-left-radius: 4px; }",
                    ".msg-bubble.user { background: linear-gradient(135deg, #1a3a6e, #1e4080); border: 1px solid rgba(255,255,255,0.1); color: #e8f0ff; border-top-right-radius: 4px; }",

                    // Table
                    ".result-table-wrap { margin-top: 10px; overflow-x: auto; border-radius: 10px; border: 1px solid rgba(255,140,0,0.2); }",
                    ".result-table { width: 100%; border-collapse: collapse; font-family: 'JetBrains Mono', monospace; font-size: 11px; }",
                    ".result-table th { background: rgba(255,140,0,0.12); color: #ff8c00; font-weight: 700; padding: 7px 10px; text-align: left; white-space: nowrap; border-bottom: 1px solid rgba(255,140,0,0.2); letter-spacing: 0.5px; }",
                    ".result-table td { padding: 6px 10px; color: rgba(255,255,255,0.75); border-bottom: 1px solid rgba(255,255,255,0.04); white-space: nowrap; }",
                    ".result-table tr:last-child td { border-bottom: none; }",
                    ".result-table tr:hover td { background: rgba(255,255,255,0.03); }",
                    ".result-count { font-size: 11px; color: rgba(255,255,255,0.4); font-family: 'JetBrains Mono', monospace; margin-bottom: 6px; }",

                    // Typing
                    ".typing-indicator { display: flex; align-items: center; gap: 5px; padding: 4px 0; }",
                    ".typing-dot { width: 6px; height: 6px; background: rgba(255,140,0,0.6); border-radius: 50%; animation: typingBounce 1.2s infinite ease-in-out; }",
                    ".typing-dot:nth-child(2){animation-delay:0.2s}",
                    ".typing-dot:nth-child(3){animation-delay:0.4s}",
                    "@keyframes typingBounce { 0%,60%,100%{transform:translateY(0);opacity:0.4} 30%{transform:translateY(-5px);opacity:1} }",

                    // Bottom wizard
                    ".socar-bottom { flex-shrink: 0; background: #0d1526; border-top: 1px solid rgba(255,255,255,0.07); }",
                    ".step-bar { display: flex; align-items: center; padding: 10px 24px 0; }",
                    ".step-item { display: flex; align-items: center; gap: 6px; font-size: 10px; font-family: 'JetBrains Mono', monospace; color: rgba(255,255,255,0.3); flex: 1; }",
                    ".step-item.active { color: #ff8c00; }",
                    ".step-item.done { color: rgba(255,255,255,0.45); }",
                    ".step-num { width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; flex-shrink: 0; }",
                    ".step-item.active .step-num { background: #ff8c00; border-color: #ff8c00; color: white; box-shadow: 0 0 8px rgba(255,140,0,0.5); }",
                    ".step-item.done .step-num { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.15); }",
                    ".step-line { height: 1px; flex: 1; background: rgba(255,255,255,0.08); margin: 0 5px; }",
                    ".step-line.done { background: rgba(255,140,0,0.35); }",
                    ".wizard-panel { padding: 12px 24px 16px; }",
                    ".wizard-label { font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.3); letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 8px; font-family: 'JetBrains Mono', monospace; }",
                    ".chip-group { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }",
                    ".chip { padding: 5px 13px; border-radius: 20px; border: 1.5px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.5); font-size: 11.5px; font-weight: 600; cursor: pointer; transition: all 0.15s ease; font-family: 'JetBrains Mono', monospace; user-select: none; }",
                    ".chip:hover { border-color: rgba(255,140,0,0.45); color: rgba(255,255,255,0.85); background: rgba(255,140,0,0.05); }",
                    ".chip.selected { border-color: #ff8c00; background: rgba(255,140,0,0.1); color: #ff8c00; box-shadow: 0 0 10px rgba(255,140,0,0.18); }",
                    ".input-row { display: flex; gap: 8px; align-items: center; }",
                    ".socar-input { flex: 1; background: rgba(255,255,255,0.05); border: 1.5px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 9px 13px; color: #fff; font-size: 13px; font-family: 'Syne', sans-serif; outline: none; transition: border-color 0.2s; }",
                    ".socar-input:focus { border-color: rgba(255,140,0,0.5); }",
                    ".socar-input::placeholder { color: rgba(255,255,255,0.22); }",
                    ".wizard-nav { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }",
                    ".btn-prev { padding: 8px 18px; border-radius: 8px; border: 1.5px solid rgba(255,255,255,0.1); background: transparent; color: rgba(255,255,255,0.45); font-size: 11px; font-weight: 600; cursor: pointer; font-family: 'Syne', sans-serif; transition: all 0.15s; }",
                    ".btn-prev:hover { border-color: rgba(255,255,255,0.25); color: #fff; }",
                    ".btn-next { padding: 8px 22px; border-radius: 8px; border: none; background: linear-gradient(135deg, #ff8c00, #e65c00); color: white; font-size: 11px; font-weight: 700; cursor: pointer; font-family: 'Syne', sans-serif; box-shadow: 0 4px 12px rgba(255,140,0,0.3); transition: all 0.15s; }",
                    ".btn-next:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(255,140,0,0.4); }",
                    ".btn-next:active { transform: translateY(0); }",
                    ".btn-next:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }"
                ].join("\n");
                document.head.appendChild(oStyle);

                var oApp = document.getElementById("socarApp");
                if (!oApp) return;

                oApp.innerHTML =
                    "<div class='socar-chat-root'>" +
                        "<div class='socar-header'>" +
                            "<div class='socar-logo'>S</div>" +
                            "<div class='socar-header-text'>" +
                                "<h1>SOCAR SAP Bot</h1>" +
                                "<p>Intelligent ERP Command Interface</p>" +
                            "</div>" +
                            "<div class='socar-status'><div class='socar-status-dot'></div>CONNECTED</div>" +
                        "</div>" +
                        "<div class='socar-messages' id='socarMessages'>" +
                            "<div class='msg-row'>" +
                                "<div class='msg-avatar bot'>S</div>" +
                                "<div class='msg-bubble bot'>Hello! I am your SOCAR SAP Bot. Select your parameters below and execute a command against your SAP backend.</div>" +
                            "</div>" +
                        "</div>" +
                        "<div class='socar-bottom'>" +
                            "<div class='step-bar' id='socarStepBar'></div>" +
                            "<div class='wizard-panel' id='socarWizardPanel'></div>" +
                        "</div>" +
                    "</div>";

                this._renderStepBar();
                this._renderWizardPanel();
            },

            _renderStepBar: function () {
                var oBar = document.getElementById("socarStepBar");
                if (!oBar) return;
                var aSteps = ["Server & Module", "Action", "Variable & Value"];
                var iCurrent = this._state.step;
                var sHtml = "";
                aSteps.forEach(function (sTitle, i) {
                    var iNum = i + 1;
                    var sCls = iNum < iCurrent ? "done" : iNum === iCurrent ? "active" : "";
                    sHtml += "<div class='step-item " + sCls + "'><div class='step-num'>" + (iNum < iCurrent ? "v" : iNum) + "</div><span>" + sTitle + "</span></div>";
                    if (i < aSteps.length - 1) sHtml += "<div class='step-line " + (iNum < iCurrent ? "done" : "") + "'></div>";
                });
                oBar.innerHTML = sHtml;
            },

            _renderWizardPanel: function () {
                var oPanel = document.getElementById("socarWizardPanel");
                if (!oPanel) return;
                var sHtml = "";

                if (this._state.step === 1) {
                    sHtml += this._renderChipGroup("SERVER", this._config.servers, this._state.Server, "server");
                    sHtml += this._renderChipGroup("MODULE", this._config.modules, this._state.ModuleName, "module");
                } else if (this._state.step === 2) {
                    sHtml += this._renderChipGroup("ACTION", this._config.actions, this._state.Action, "action");
                } else if (this._state.step === 3) {
                    sHtml += this._renderChipGroup("FILTER / SORT BY", this._config.variables, this._state.VariableName, "variable");
                    // Only show input if action is FILTER
                    if (this._state.Action === "FILTER") {
                        sHtml += "<div class='wizard-label'>FILTER VALUE</div>";
                        sHtml += "<div class='input-row'><input class='socar-input' id='socarInput' placeholder='Enter value to filter...' value='" + this._state.InputValue + "' /></div>";
                    } else {
                        sHtml += "<div class='wizard-label' style='color:rgba(255,200,0,0.5);font-size:10px;'>Action is " + this._state.Action + " — no filter value needed</div>";
                    }
                }

                sHtml += "<div class='wizard-nav'>";
                if (this._state.step > 1) sHtml += "<button class='btn-prev' id='btnPrev'>Back</button>";
                sHtml += "<button class='btn-next' id='btnNext'>" + (this._state.step === 3 ? "Execute" : "Next") + "</button>";
                sHtml += "</div>";

                oPanel.innerHTML = sHtml;
                this._attachWizardEvents();
            },

            _renderChipGroup: function (sLabel, aItems, sSelected, sType) {
                var sHtml = "<div class='wizard-label'>" + sLabel + "</div><div class='chip-group'>";
                aItems.forEach(function (sItem) {
                    sHtml += "<div class='chip" + (sItem === sSelected ? " selected" : "") + "' data-type='" + sType + "' data-value='" + sItem + "'>" + sItem + "</div>";
                });
                return sHtml + "</div>";
            },

            _attachWizardEvents: function () {
                var that = this;

                document.querySelectorAll(".chip").forEach(function (oChip) {
                    oChip.addEventListener("click", function () {
                        var sType  = this.dataset.type;
                        var sValue = this.dataset.value;
                        if (sType === "server")   that._state.Server       = sValue;
                        if (sType === "module")   that._state.ModuleName   = sValue;
                        if (sType === "action")   that._state.Action       = sValue;
                        if (sType === "variable") that._state.VariableName = sValue;
                        document.querySelectorAll(".chip[data-type='" + sType + "']").forEach(function (c) { c.classList.remove("selected"); });
                        this.classList.add("selected");
                    });
                });

                var oBtnNext = document.getElementById("btnNext");
                if (oBtnNext) {
                    oBtnNext.addEventListener("click", function () {
                        if (that._state.step === 3) {
                            if (that._state.Action === "FILTER") {
                                var oInput = document.getElementById("socarInput");
                                if (oInput) that._state.InputValue = oInput.value.trim();
                                if (!that._state.InputValue) {
                                    oInput.style.borderColor = "#ef4444";
                                    oInput.placeholder = "Please enter a filter value!";
                                    return;
                                }
                            } else {
                                that._state.InputValue = "-";
                            }
                            that._executeCommand();
                        } else {
                            that._state.step++;
                            that._renderStepBar();
                            that._renderWizardPanel();
                        }
                    });
                }

                var oBtnPrev = document.getElementById("btnPrev");
                if (oBtnPrev) {
                    oBtnPrev.addEventListener("click", function () {
                        that._state.step--;
                        that._renderStepBar();
                        that._renderWizardPanel();
                    });
                }
            },

            // ── Chat helpers ──────────────────────────────────────────
            _addUserMessage: function () {
                var s = this._state;
                var sMsg = "<b>" + s.Action + "</b> on <b>" + s.Server + "</b> / <b>" + s.ModuleName + "</b>";
                if (s.Action === "FILTER") {
                    sMsg += "<br>Filter: <b>" + s.VariableName + "</b> = <b>" + s.InputValue + "</b>";
                } else if (s.Action === "SORT") {
                    sMsg += "<br>Sort by: <b>" + s.VariableName + "</b>";
                }
                this._appendMessage("user", sMsg);
            },

            _addTypingIndicator: function () {
                var oMessages = document.getElementById("socarMessages");
                if (!oMessages) return;
                oMessages.insertAdjacentHTML("beforeend",
                    "<div class='msg-row' id='typingRow'>" +
                        "<div class='msg-avatar bot'>S</div>" +
                        "<div class='msg-bubble bot'><div class='typing-indicator'>" +
                            "<div class='typing-dot'></div><div class='typing-dot'></div><div class='typing-dot'></div>" +
                        "</div></div>" +
                    "</div>"
                );
                oMessages.scrollTop = oMessages.scrollHeight;
            },

            _removeTypingIndicator: function () {
                var oRow = document.getElementById("typingRow");
                if (oRow) oRow.remove();
            },

            _addBotResult: function (oResult) {
                var that = this;
                var aRows = [];

                // Parse JSON from InputValue field
                try {
                    aRows = JSON.parse(oResult.InputValue);
                } catch (e) {
                    this._appendMessage("bot", "Result received but could not parse data: " + oResult.InputValue);
                    return;
                }

                if (!aRows || aRows.length === 0) {
                    this._appendMessage("bot", "No records found for your query.");
                    return;
                }

                // Build HTML table
                var sTable = "<div class='result-count'>" + aRows.length + " record(s) found</div>";
                sTable += "<div class='result-table-wrap'><table class='result-table'><thead><tr>";

                that._columns.forEach(function (oCol) {
                    sTable += "<th>" + oCol.label + "</th>";
                });
                sTable += "</tr></thead><tbody>";

                aRows.forEach(function (oRow) {
                    sTable += "<tr>";
                    that._columns.forEach(function (oCol) {
                        sTable += "<td>" + (oRow[oCol.key] || "-") + "</td>";
                    });
                    sTable += "</tr>";
                });

                sTable += "</tbody></table></div>";

                this._appendMessage("bot", "Command executed — <b>" + aRows.length + "</b> record(s) returned:" + sTable);
            },

            _addBotError: function (sMsg) {
                this._appendMessage("bot", "Something went wrong: " + sMsg);
            },

            _appendMessage: function (sType, sHtml) {
                var oMessages = document.getElementById("socarMessages");
                if (!oMessages) return;
                oMessages.insertAdjacentHTML("beforeend",
                    "<div class='msg-row " + sType + "'>" +
                        "<div class='msg-avatar " + sType + "'>" + (sType === "bot" ? "S" : "U") + "</div>" +
                        "<div class='msg-bubble " + sType + "'>" + sHtml + "</div>" +
                    "</div>"
                );
                oMessages.scrollTop = oMessages.scrollHeight;
            },

            // ── API Call ──────────────────────────────────────────────
            _executeCommand: function () {
                var that   = this;
                var oState = this._state;

                this._addUserMessage();
                this._addTypingIndicator();

                var oBtnNext = document.getElementById("btnNext");
                if (oBtnNext) oBtnNext.disabled = true;

                var sBaseUrl   = "/sap/opu/odata4/sap/zui_rap_chatbot_ov4_nh1/srvd/sap/zui_rap_chatbot_nh1/0001";
                var sActionUrl = sBaseUrl + "/ZI_CHATBOT_NH(SingletonKey='E')/com.sap.gateway.srvd.zui_rap_chatbot_nh1.v0001.ExecuteBotCommand";

                fetch(sBaseUrl + "/ZI_CHATBOT_NH(SingletonKey='E')", {
                    method: "GET",
                    headers: { "X-CSRF-Token": "Fetch", "Accept": "application/json", "sap-client": "100" }
                })
                .then(function (oTokenResponse) {
                    var sToken = oTokenResponse.headers.get("x-csrf-token");
                    return fetch(sActionUrl, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json",
                            "X-CSRF-Token": sToken,
                            "sap-client": "100"
                        },
                        body: JSON.stringify({
                            Server:       oState.Server,
                            ModuleName:   oState.ModuleName,
                            Action:       oState.Action,
                            VariableName: oState.VariableName,
                            InputValue:   oState.InputValue
                        })
                    });
                })
                .then(function (oResponse) { return oResponse.json(); })
                .then(function (oResult) {
                    console.log(oResult)
                    that._removeTypingIndicator();
                    if (oResult.error) {
                        that._addBotError(oResult.error.message);
                    } else {
                        that._addBotResult(oResult);
                    }
                    that._state.step = 1;
                    that._state.InputValue = "";
                    that._renderStepBar();
                    that._renderWizardPanel();
                })
                .catch(function (oError) {
                    that._removeTypingIndicator();
                    that._addBotError(oError.message);
                    var oBtn = document.getElementById("btnNext");
                    if (oBtn) oBtn.disabled = false;
                });
            }
        });
    }
);
