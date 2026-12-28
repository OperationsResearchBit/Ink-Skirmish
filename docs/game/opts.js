document.body.insertAdjacentHTML('beforeend',`<div id="opts" hidden>
<div class="tabs" role="tablist"><button role="tab" data-p="play" aria-selected="true">Play</button><button role="tab" data-p="banner" aria-selected="false">Banner</button><button role="tab" data-p="army" aria-selected="false">Army</button><button role="tab" data-p="awards" aria-selected="false">Awards</button><button role="tab" data-p="account" aria-selected="false">Account</button></div>
<div class="pane" id="p-play">
<button id="kb" class="cta">${Mode.kb}</button>
<label>Wind <input id="wind" type="range" min="0" max="100" value="55"></label>
<button id="mute" aria-pressed="true">Sound: on</button>
${Mode.extraBtn}<button id="how">How to play: first order again</button>
<button onclick="location.href='practice/index.html'">Practice: Fountain Pen</button>
<div class="links">${Mode.links}<a href="https://github.com/OperationsResearchBit/Ink-Skirmish" target="_blank" rel="noopener" style="color:inherit">Source code</a><a href="https://github.com/OperationsResearchBit/Ink-Skirmish/issues" target="_blank" rel="noopener" style="color:inherit">Send feedback</a></div>
</div>
<div class="pane" id="p-banner" hidden></div>
<div class="pane" id="p-army" hidden></div>
<div class="pane" id="p-awards" hidden></div>
<div class="pane" id="p-account" hidden><div id="acct"></div></div>
</div>`);
/* Close button, so Options can be dismissed mid-game even when the panel covers the gear. */
{const o=document.getElementById('opts'),x=document.createElement('button');x.id='optsx';x.type='button';x.textContent='✕ Close';
x.style.cssText='position:sticky;top:0;z-index:2;display:block;margin:0 0 6px auto;min-height:44px;padding:6px 14px;border:2px solid #1d2b53;border-radius:10px;background:#fff;color:#1d2b53;font-weight:700';
x.onclick=()=>{o.hidden=true};o.prepend(x)}
