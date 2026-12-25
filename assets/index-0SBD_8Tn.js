var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=new Map;function r(e){e.style.animation=`boot-overlay-fade 0.3s ease forwards`,e.addEventListener(`animationend`,()=>{e.remove()},{once:!0}),setTimeout(()=>{e.parentNode&&e.remove()},500)}function i(e){n.forEach(e=>{e.stopAnimation()}),n.clear(),document.querySelectorAll(`.boot-overlay`).forEach(e=>{e.remove()});let t=e.dataset.bootType??`boot`;t===`boot`&&document.querySelectorAll(`.boot-overlay`).forEach(e=>{r(e)});let i={element:e,bootType:t,overlay:null,cleanupFns:[],stopAnimation:()=>{i.cleanupFns.forEach(e=>e()),i.cleanupFns=[],i.overlay?.parentNode&&(r(i.overlay),i.overlay=null),n.delete(e)}};if(n.set(e,i),t===`shutdown`||t===`reboot`){let t=e.querySelector(`[data-boot-overlay]`);if(t){i.overlay=t;let r=getComputedStyle(t).animationDelay,a=parseFloat(r)*(r.includes(`ms`)?1:1e3);setTimeout(()=>{n.has(e)&&t.parentNode&&document.body.appendChild(t)},a)}}a(e,i)}function a(e,t){let r=document.getElementById(`terminal-output`);if(r){let e=()=>{t.stopAnimation()};r.addEventListener(`scroll`,e,{once:!0}),t.cleanupFns.push(()=>{r.removeEventListener(`scroll`,e)})}let i=e=>{e.key!==`Shift`&&e.key!==`Control`&&e.key!==`Alt`&&e.key!==`Meta`&&t.stopAnimation()};setTimeout(()=>{n.has(e)&&(document.addEventListener(`keydown`,i,{once:!0}),t.cleanupFns.push(()=>{document.removeEventListener(`keydown`,i)}))},100);let a=()=>{t.stopAnimation()};setTimeout(()=>{n.has(e)&&(document.addEventListener(`click`,a,{once:!0}),t.cleanupFns.push(()=>{document.removeEventListener(`click`,a)}))},100);let o=new MutationObserver(()=>{e.nextElementSibling&&(t.stopAnimation(),o.disconnect())});r&&(o.observe(r,{childList:!0,subtree:!0}),t.cleanupFns.push(()=>{o.disconnect()}));let s=new MutationObserver(()=>{document.body.contains(e)||(t.stopAnimation(),s.disconnect())});s.observe(document.body,{childList:!0,subtree:!0}),t.cleanupFns.push(()=>{s.disconnect()})}var o=new Map;function s(e,t){let n=e.querySelector(`[data-bsod-progress]`);if(!n)return;let r=0,i=setInterval(()=>{o.has(e)?(r=(r+1)%101,n.textContent=String(r)):clearInterval(i)},100);t.cleanupFns.push(()=>{clearInterval(i)})}function c(e,t){let n=e.querySelector(`[data-bsod-cursor]`);if(!n)return;let r=!0,i=setInterval(()=>{o.has(e)?(r=!r,n.style.visibility=r?`visible`:`hidden`):clearInterval(i)},530);t.cleanupFns.push(()=>{clearInterval(i)})}function l(e){o.forEach(e=>{e.stopAnimation()}),o.clear(),document.querySelectorAll(`.bsod-overlay`).forEach(e=>{e.remove()});let t=e.dataset.bsodStyle??`modern`,n={element:e,style:t,cleanupFns:[],stopAnimation:()=>{n.cleanupFns.forEach(e=>e()),n.cleanupFns=[],e.parentNode&&function(e){e.style.animation=`bsod-fade-out 0.3s ease forwards`,e.addEventListener(`animationend`,()=>{e.remove()},{once:!0}),setTimeout(()=>{e.parentNode&&e.remove()},500)}(e),o.delete(e)}};o.set(e,n),document.body.appendChild(e),t===`modern`?s(e,n):c(e,n),u(e,n)}function u(e,t){let n=document.getElementById(`terminal-output`),r=e=>{e.key!==`Shift`&&e.key!==`Control`&&e.key!==`Alt`&&e.key!==`Meta`&&t.stopAnimation()};setTimeout(()=>{o.has(e)&&(document.addEventListener(`keydown`,r,{once:!0}),t.cleanupFns.push(()=>{document.removeEventListener(`keydown`,r)}))},100);let i=()=>{t.stopAnimation()};setTimeout(()=>{o.has(e)&&(document.addEventListener(`click`,i,{once:!0}),t.cleanupFns.push(()=>{document.removeEventListener(`click`,i)}))},100);let a=new MutationObserver(n=>{for(let r of n)for(let n of r.addedNodes)if(n!==e&&n.nodeType===Node.ELEMENT_NODE){t.stopAnimation(),a.disconnect();return}});n&&(a.observe(n,{childList:!0,subtree:!0}),t.cleanupFns.push(()=>{a.disconnect()}));let s=new MutationObserver(()=>{document.body.contains(e)||(t.stopAnimation(),s.disconnect())});s.observe(document.body,{childList:!0,subtree:!0}),t.cleanupFns.push(()=>{s.disconnect()})}var d=new Map;function f(e,t){return{width:e,height:t,cells:new Uint8Array(e*t),generation:0}}function p(e,t,n){return e.cells[n*e.width+t]}function m(e,t,n,r){e.cells[n*e.width+t]=r}function h(e,t){return(e%t+t)%t}function g(e,t,n){let r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)(a!==0||i!==0)&&p(e,h(t+a,e.width),h(n+i,e.height))>0&&r++;return r}function _(e){let t=f(e.width,e.height);t.generation=e.generation+1;for(let n=0;n<e.height;n++)for(let r=0;r<e.width;r++){let i=g(e,r,n);p(e,r,n)>0?m(t,r,n,+(i===2||i===3)):m(t,r,n,i===3?2:0)}return t}function v(e,t){for(let n=0;n<e.cells.length;n++)e.cells[n]=+(Math.random()<t)}function y(e,t){let n=Math.floor(e.width/2),r=Math.floor(e.height/2);switch(t){case`acorn`:m(e,n+1,r-1,1),m(e,n+3,r,1),m(e,n,r+1,1),m(e,n+1,r+1,1),m(e,n+4,r+1,1),m(e,n+5,r+1,1),m(e,n+6,r+1,1);break;case`glider`:m(e,n+1,r-1,1),m(e,n-1,r,1),m(e,n+1,r,1),m(e,n,r+1,1),m(e,n+1,r+1,1);break;case`blinker`:m(e,n-1,r,1),m(e,n,r,1),m(e,n+1,r,1);break;default:v(e,.3)}}function b(){let e=getComputedStyle(document.documentElement);return{accent:e.getPropertyValue(`--terminal-accent`).trim(),dim:e.getPropertyValue(`--terminal-dim`).trim(),bg:e.getPropertyValue(`--terminal-bg`).trim()}}function x(e,t,n,r,i){e.fillStyle=n.bg,e.fillRect(0,0,e.canvas.width,e.canvas.height);for(let a=0;a<t.height;a++)for(let o=0;o<t.width;o++){let s=p(t,o,a);s!==0&&(e.fillStyle=s===2?n.accent:n.dim,e.globalAlpha=s===2?1:.7,e.fillRect(o*r,a*i,r,i))}e.globalAlpha=1}function S(){d.forEach(e=>{e.stopAnimation()}),d.clear()}function ee(e,t){let n=()=>{t.stopAnimation()};window.addEventListener(`scroll`,n,{once:!0});let r=new MutationObserver(e=>{for(let n of e)if(n.type===`childList`&&n.addedNodes.length>0){for(let e of n.addedNodes)if(e instanceof HTMLElement&&e.classList.contains(`output-line`)){t.stopAnimation(),r.disconnect();return}}}),i=document.querySelector(`.terminal-output`);i&&r.observe(i,{childList:!0});let a=new MutationObserver(()=>{document.body.contains(e)||(t.stopAnimation(),a.disconnect())});a.observe(document.body,{childList:!0,subtree:!0});let o=t.stopAnimation;t.stopAnimation=()=>{window.removeEventListener(`scroll`,n),r.disconnect(),a.disconnect(),o()}}function C(e,t,n,r){S();let i=e.getContext(`2d`);if(!i)return;let a=e.dataset.speed,o=e.dataset.density,s=e.dataset.pattern,c=a?parseFloat(a):t,l=o?parseFloat(o):n,u=s??r,p=Math.floor(e.width/10),m=Math.floor(e.height/10),h=e.width/p,g=e.height/m,C=f(p,m);u&&u!==`random`?y(C,u):v(C,l);let w={animationId:null,grid:C,canvas:e,speed:c,lastUpdate:performance.now(),cellWidth:h,cellHeight:g,stopAnimation:()=>{w.animationId!==null&&(cancelAnimationFrame(w.animationId),w.animationId=null),d.delete(e)}};d.set(e,w);let te=b();x(i,w.grid,te,w.cellWidth,w.cellHeight);function ne(e){if(!w.animationId)return;let t=1e3/w.speed;if(e-w.lastUpdate>=t){w.grid=_(w.grid);let t=b();i&&x(i,w.grid,t,w.cellWidth,w.cellHeight),w.lastUpdate=e}w.animationId=requestAnimationFrame(ne)}w.animationId=requestAnimationFrame(ne),ee(e,w)}function w(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var te=new Map;function ne(){te.forEach(e=>{e.stopAnimation()}),te.clear(),document.querySelectorAll(`.matrix-rain`).forEach(e=>{e.querySelectorAll(`.matrix-column`).forEach(e=>{e.style.animationPlayState=`paused`})})}function re(e){te.forEach((e,t)=>{e.stopAnimation(),t.querySelectorAll(`.matrix-column`).forEach(e=>{e.style.animationPlayState=`paused`})}),te.clear();let t=e.dataset.matrixChars??``;if(!t){console.warn(`[Matrix] No character set found in data-matrix-chars`);return}if(w())return;let n={animationId:null,frameCount:0,matrixChars:t,rainElement:e,stopAnimation:()=>{n.animationId&&=(cancelAnimationFrame(n.animationId),null),te.delete(e)}};te.set(e,n);function r(){return t[Math.floor(Math.random()*t.length)]}function i(){n.frameCount++,e.querySelectorAll(`.matrix-column`).forEach(e=>{let t=e.querySelectorAll(`.matrix-char`),i=parseInt(e.dataset.trailLength??`20`);t.forEach((e,t)=>{if(e.classList.contains(`matrix-char-bright`))(n.frameCount%45==0||n.frameCount%60==0&&Math.random()<.5)&&(e.textContent=r());else{let a=i-t-1,o=Math.max(8,Math.floor(a/2));n.frameCount%o===0&&Math.random()<.3&&(e.textContent=r())}})}),n.animationId=requestAnimationFrame(i)}n.animationId=requestAnimationFrame(i),T(e,n)}function T(e,t){let n=document.getElementById(`terminal-output`);n&&n.addEventListener(`scroll`,()=>{t.stopAnimation()},{once:!0});let r=new MutationObserver(()=>{e.nextElementSibling&&(t.stopAnimation(),r.disconnect())});n&&r.observe(n,{childList:!0,subtree:!0});let i=new MutationObserver(()=>{document.body.contains(e)||(t.stopAnimation(),i.disconnect())});i.observe(document.body,{childList:!0,subtree:!0})}var E=new Map;function ie(){E.forEach(e=>{e.cleanupFns.forEach(e=>e()),e.styleElement.remove(),e.container.remove()}),E.clear(),document.querySelectorAll(`.melt-container`).forEach(e=>e.remove()),document.querySelectorAll(`style[data-melt-styles]`).forEach(e=>e.remove())}function ae(e,t,n){let r=/linear-gradient\(\s*(\d+)deg\s*,\s*(.+)\)/.exec(t);if(!r)return null;parseInt(r[1]);let i=r[2],a,o,s,c;a=n.left,o=n.top,s=n.right,c=n.top;let l=e.createLinearGradient(a,o,s,c),u=i.matchAll(/(#[0-9a-fA-F]{6}|rgb[a]?\([^)]+\))\s*(\d+)?%?/g);for(let e of u){let t=e[1],n=e[2]?parseInt(e[2])/100:0;try{l.addColorStop(n,t)}catch{}}return l}function oe(e,t,n,r){try{let i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null),a;for(;a=i.nextNode();){let t=a.textContent||``;if(!t.trim())continue;let i=a.parentElement;if(!i)continue;let o=getComputedStyle(i),s=o.fontSize,c=o.fontFamily,l=o.fontWeight,u=document.createRange();if(u.selectNodeContents(a),typeof u.getClientRects!=`function`)continue;let d=u.getClientRects();if(d.length===0)continue;let f=(o.getPropertyValue(`-webkit-background-clip`)||o.backgroundClip)===`text`,p=o.color||r;if(f){let t=i.getBoundingClientRect(),n=o.backgroundImage;if(n?.includes(`linear-gradient`)){let r=ae(e,n,t);r&&(p=r)}}e.fillStyle=p,e.font=`${parseInt(l)>=600?`bold `:``}${s} ${c||n}`;for(let n of d)n.width>0&&n.height>0&&e.fillText(t,n.left,n.top+n.height*.85)}}catch{}}function se(){let e=window.innerWidth,t=window.innerHeight,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=getComputedStyle(document.documentElement),a=i.getPropertyValue(`--terminal-bg`).trim()||`#0a0a0a`,o=i.getPropertyValue(`--terminal-fg`).trim()||`#00ff00`,s=i.getPropertyValue(`--terminal-font-family`)||`monospace`;r.fillStyle=a,r.fillRect(0,0,e,t);let c=document.querySelector(`header`);c&&oe(r,c,s,o);let l=document.getElementById(`terminal-output`);l&&oe(r,l,s,o);let u=document.querySelector(`.terminal-input-container`);return u&&oe(r,u,s,o),n}function ce(e){ie();let t=window.innerWidth,n=window.innerHeight,r=document.createElement(`style`);r.setAttribute(`data-melt-styles`,``),r.textContent=`
    @keyframes melt-drop {
      0% {
        transform: translateY(0);
        opacity: 1;
      }
      100% {
        transform: translateY(${n*1.5}px);
        opacity: 0.4;
      }
    }
    @keyframes melt-message-fade {
      0% { opacity: 0; }
      100% { opacity: 1; }
    }
  `,document.head.appendChild(r);let i=document.createElement(`div`);i.className=`melt-container`;let a=se().toDataURL(`image/png`),o=Math.ceil(t/12),s=function(e){return()=>(e=e*0x41c64e6d+12345&0x7fffffff)/0x7fffffff}(Date.now());for(let e=0;e<o;e++){let r=document.createElement(`div`);r.className=`melt-column`,r.style.left=`${e*12}px`,r.style.width=`12px`,r.style.height=`${n}px`,r.style.backgroundImage=`url(${a})`,r.style.backgroundPosition=`-${e*12}px 0`,r.style.backgroundSize=`${t}px ${n}px`;let c=Math.abs(e-o/2)/(o/2)*.4+s()*.3,l=2.5+s()*1.5;r.style.animation=`melt-drop ${l}s ease-in ${c}s forwards`,i.appendChild(r)}let c=document.createElement(`div`);c.className=`melt-message`,c.textContent=`yeah, you probably shouldn't do that`,c.style.animation=`melt-message-fade 0.5s ease-out 2s forwards`,i.appendChild(c),document.body.appendChild(i);let l={container:i,styleElement:r,cleanupFns:[]};E.set(e,l);let u=setTimeout(()=>{E.has(e)&&ie()},6500);l.cleanupFns.push(()=>clearTimeout(u)),setTimeout(()=>{if(!E.has(e))return;let t=()=>ie(),n=e=>{[`Shift`,`Control`,`Alt`,`Meta`].includes(e.key)||t()},r=()=>t();document.addEventListener(`keydown`,n,{once:!0}),document.addEventListener(`click`,r,{once:!0}),l.cleanupFns.push(()=>{document.removeEventListener(`keydown`,n),document.removeEventListener(`click`,r)})},500)}var D=class e{flags=new Map;positionals=[];static VALUE_FLAGS=new Set([`f`,`L`,`w`]);constructor(t){let n=[];for(let e of t)if(e.startsWith(`-`)&&!e.startsWith(`--`)&&e.length>2)for(let t=1;t<e.length;t++)n.push(`-${e[t]}`);else n.push(e);for(let t=0;t<n.length;t++){let r=n[t];if(r.startsWith(`--`)){let e=r.substring(2),i=n[t+1];i!==void 0&&!i.startsWith(`--`)&&!i.startsWith(`-`)?(this.flags.set(e,i),t++):this.flags.set(e,!0)}else if(r.startsWith(`-`)&&r.length===2){let i=r.substring(1),a=n[t+1];a!==void 0&&!a.startsWith(`-`)&&(e.VALUE_FLAGS.has(i)||/^\d+$/.test(a))?(this.flags.set(i,a),t++):this.flags.set(i,!0)}else this.positionals.push(r)}}getFlag(e){return this.flags.get(e)}hasFlag(e){return this.flags.has(e)}getPositional(e){return this.positionals[e]}getAllFlags(){return new Map(this.flags)}getAllPositionals(){return[...this.positionals]}get positionalCount(){return this.positionals.length}},O={name:`date`,description:`Display current date and time`,execute:(e,t)=>new D(e).hasFlag(`help`)?{output:`Usage: date

Description:
  Display the current date and time in the system's default format

Examples:
  date                 # Show current date and time`}:{output:new Date().toString()}},le={name:`echo`,description:`Display a line of text`,execute:(e,t)=>{if(new D(e).hasFlag(`help`))return{output:`Usage: echo [options] [text...]

Description:
  Display a line of text or pass through stdin content

Options:
  -e                   Enable interpretation of escape sequences

Examples:
  echo "Hello World"   # Display text
  echo -e "Line1\\nLine2"  # Use escape sequences
  cat file.txt | echo  # Pass through stdin`};let n=!1,r=[],i;for(let t of e)t===`-e`?n=!0:r.push(t);return r.length===0&&t?(i=t).endsWith(`
`)&&(i=i.slice(0,-1)):i=r.join(` `),n&&(i=i.replace(/\\n/g,`
`).replace(/\\t/g,`	`).replace(/\\r/g,`\r`).replace(/\\b/g,`\b`).replace(/\\f/g,`\f`).replace(/\\v/g,`\v`).replace(/\\\\/g,`\\`)),{output:i}}},k={username:`darin`,name:`Darin Chambers`,tagline:`Technologist, Inventor | Building What's Next on Rock-Solid Foundations`,domain:`darinchambers.com`,siteUrl:`https://darinchambers.com`,email:`hello@darinchambers.com`,social:{github:`https://github.com/darinc`,linkedin:`https://www.linkedin.com/in/darinchambers`},defaultTheme:`dc`};function ue(e,t){if(typeof e!=`string`||e.trim()===``)throw Error(`site.config.json: "${t}" must be a non-empty string`)}ue(k.username,`username`),ue(k.name,`name`),ue(k.tagline,`tagline`),ue(k.domain,`domain`),ue(k.siteUrl,`siteUrl`),ue(k.email,`email`),ue(k.social.github,`social.github`),ue(k.social.linkedin,`social.linkedin`),ue(k.defaultTheme,`defaultTheme`);var A=k,de=`/home/${A.username}`,j={HOME:de,HOME_GUEST:`/home/guest`,CONTENT_BLOG:`${de}/blog`,CONTENT_PORTFOLIO:`${de}/portfolio`,CONTENT_POSTS:`${de}/posts`,CONTENT_HELP:`${de}/content/help.md`,CONTENT_ABOUT:`${de}/content/about.md`,CONTENT_CONTACT:`${de}/content/contact.md`,CONFIG_ALIASES:`/home/guest/.alias`,CONFIG_SETTINGS:`${de}/.settings`,CONFIG_ENV:`${de}/.env`},fe={CLEAR_SCREEN:`__CLEAR__`,NO_OUTPUT:`__NO_OUTPUT__`},M={SETTINGS:`terminal_settings`,ENVIRONMENT:`terminal_env_vars`},pe={EMPTY_PORTFOLIO:`No portfolio projects yet. Check back soon!`,EMPTY_BLOG:`No blog posts yet. Check back soon!`,EMPTY_POSTS:`No posts yet. Check back soon!`,NO_TAGS_AVAILABLE:`No tags available yet.`},me={theme:{preset:A.defaultTheme,customColors:void 0},font:{size:16,family:`Fira Code`},effects:{scanLines:!1,glow:!1,border:!0,animationSpeed:1,soundEffects:!1,autoScrollBehavior:!0},prompt:{format:`\\W \\$ `},screensaver:{enabled:!0,timeoutMinutes:5,activeScreensaver:`matrix`}},he={MIN_TIMEOUT_MINUTES:1,MAX_TIMEOUT_MINUTES:60,ACTIVITY_DEBOUNCE_MS:100,DEFAULT_SCREENSAVER:`matrix`},ge=[`There is no escape.`,`You can check out any time you like, but you can never leave.`,`no`,`no thank you`,`nope`,`exit: permission denied: too interesting to leave`,`logout
Connection to ${A.domain} closed.

...just kidding. Welcome back.`];function _e(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var et=_e();function tt(e){et=e}var nt={exec:()=>null};function rt(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function N(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(P.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var it=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),P={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:rt(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:rt(e=>RegExp(`^ {0,${e}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`)),fencesBeginRegex:rt(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:rt(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:rt(e=>RegExp(`^ {0,${e}}<(?:[a-z].*>|!--)`,`i`)),blockquoteBeginRegex:rt(e=>RegExp(`^ {0,${e}}>`))},at=/^(?:[ \t]*(?:\n|$))+/,ot=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,st=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,ct=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,lt=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,ut=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,dt=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,ft=N(dt).replace(/bull/g,ut).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,``).getRegex(),pt=N(dt).replace(/bull/g,ut).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),mt=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,ht=/^[^\n]+/,gt=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,_t=N(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,gt).replace(`title`,/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),en=N(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,ut).getRegex(),tn=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,nn=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,rn=N(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,nn).replace(`tag`,tn).replace(`attribute`,/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),an=N(mt).replace(`hr`,ct).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,tn).getRegex(),on={blockquote:N(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace(`paragraph`,an).getRegex(),code:ot,def:_t,fences:st,heading:lt,hr:ct,html:rn,lheading:ft,list:en,newline:at,paragraph:an,table:nt,text:ht},sn=N(`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,ct).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,tn).getRegex(),cn={...on,lheading:pt,table:sn,paragraph:N(mt).replace(`hr`,ct).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,sn).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,tn).getRegex()},ln={...on,html:N(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace(`comment`,nn).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:nt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:N(mt).replace(`hr`,ct).replace(`heading`,` *#{1,6} *[^
]`).replace(`lheading`,ft).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).getRegex()},un=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,dn=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,fn=/^( {2,}|\\)\n(?!\s*$)/,pn=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,mn=/[\p{P}\p{S}]/u,hn=/[\s\p{P}\p{S}]/u,gn=/[^\s\p{P}\p{S}]/u,_n=N(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,hn).getRegex(),er=/(?!~)[\p{P}\p{S}]/u,tr=/(?!~)[\s\p{P}\p{S}]/u,nr=/(?:[^\s\p{P}\p{S}]|~)/u,rr=N(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,it?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),ir=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,ar=N(ir,`u`).replace(/punct/g,mn).getRegex(),or=N(ir,`u`).replace(/punct/g,er).getRegex(),sr=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,cr=N(sr,`gu`).replace(/notPunctSpace/g,gn).replace(/punctSpace/g,hn).replace(/punct/g,mn).getRegex(),lr=N(sr,`gu`).replace(/notPunctSpace/g,nr).replace(/punctSpace/g,tr).replace(/punct/g,er).getRegex(),ur=N(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,gn).replace(/punctSpace/g,hn).replace(/punct/g,mn).getRegex(),dr=N(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,mn).getRegex(),fr=N(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,gn).replace(/punctSpace/g,hn).replace(/punct/g,mn).getRegex(),pr=N(/\\(punct)/,`gu`).replace(/punct/g,mn).getRegex(),mr=N(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),hr=N(nn).replace(`(?:-->|$)`,`-->`).getRegex(),gr=N(`^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,hr).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),_r=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,F=N(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace(`label`,_r).replace(`href`,/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace(`title`,/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),ei=N(/^!?\[(label)\]\[(ref)\]/).replace(`label`,_r).replace(`ref`,gt).getRegex(),ti=N(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,gt).getRegex(),ni=N(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,ei).replace(`nolink`,ti).getRegex(),ri=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,ii={_backpedal:nt,anyPunctuation:pr,autolink:mr,blockSkip:rr,br:fn,code:dn,del:nt,delLDelim:nt,delRDelim:nt,emStrongLDelim:ar,emStrongRDelimAst:cr,emStrongRDelimUnd:ur,escape:un,link:F,nolink:ti,punctuation:_n,reflink:ei,reflinkSearch:ni,tag:gr,text:pn,url:nt},ai={...ii,link:N(/^!?\[(label)\]\((.*?)\)/).replace(`label`,_r).getRegex(),reflink:N(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,_r).getRegex()},oi={...ii,emStrongRDelimAst:lr,emStrongLDelim:or,delLDelim:dr,delRDelim:fr,url:N(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`protocol`,ri).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:N(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace(`protocol`,ri).getRegex()},si={...oi,br:N(fn).replace(`{2,}`,`*`).getRegex(),text:N(oi.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},ci={normal:on,gfm:cn,pedantic:ln},li={normal:ii,gfm:oi,breaks:si,pedantic:ai},ui={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},di=e=>ui[e];function fi(e,t){if(t){if(P.escapeTest.test(e))return e.replace(P.escapeReplace,di)}else if(P.escapeTestNoEncode.test(e))return e.replace(P.escapeReplaceNoEncode,di);return e}function pi(e){try{e=encodeURI(e).replace(P.percentDecode,`%`)}catch{return null}return e}function mi(e,t){let n=e.replace(P.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(P.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(P.slashPipe,`|`);return n}function hi(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function gi(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&P.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function _i(e,t){if(e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&--n<0)return r;return n>0?-2:-1}function ea(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function ta(e,t,n,r,i){let a=t.href,o=t.title||null,s=e[1].replace(i.other.outputLinkReplace,`$1`);r.state.inLink=!0;let c={type:e[0].charAt(0)===`!`?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:r.inlineTokens(s)};return r.state.inLink=!1,c}function na(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return r.length>=i.length?e.slice(i.length):e}).join(`
`)}var ra=class{options;rules;lexer;constructor(e){this.options=e||et}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:gi(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=na(e,t[3]||``,this.rules);return{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=hi(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:hi(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:hi(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=hi(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=s.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,e.length===0)break;let u=i.at(-1);if(u?.type===`code`)break;if(u?.type===`blockquote`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.blockquote(a);i[i.length-1]=o,n=n.substring(0,n.length-t.raw.length)+o.raw,r=r.substring(0,r.length-t.text.length)+o.text;break}if(u?.type===`list`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o,n=n.substring(0,n.length-u.raw.length)+o.raw,r=r.substring(0,r.length-t.raw.length)+o.raw,e=a.substring(i.at(-1).raw.length).split(`
`)}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:`list`,raw:``,ordered:r,start:r?+n.slice(0,-1):``,loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:`[*+-]`);let a=this.rules.other.listItemRegex(n),o=!1;for(;e;){let n=!1,r=``,s=``;if(!(t=a.exec(e))||this.rules.block.hr.test(e))break;r=t[0],e=e.substring(r.length);let c=ea(t[2].split(`
`,1)[0],t[1].length),l=e.split(`
`,1)[0],u=!c.trim(),d=0;if(this.options.pedantic?(d=2,s=c.trimStart()):u?d=t[1].length+1:(d=c.search(this.rules.other.nonSpaceChar),d=d>4?1:d,s=c.slice(d),d+=t[1].length),u&&this.rules.other.blankLine.test(l)&&(r+=l+`
`,e=e.substring(l.length+1),n=!0),!n){let t=this.rules.other.nextBulletRegex(d),n=this.rules.other.hrRegex(d),i=this.rules.other.fencesBeginRegex(d),a=this.rules.other.headingBeginRegex(d),o=this.rules.other.htmlBeginRegex(d),f=this.rules.other.blockquoteBeginRegex(d);for(;e;){let p=e.split(`
`,1)[0],m;if(l=p,this.options.pedantic?(l=l.replace(this.rules.other.listReplaceNesting,`  `),m=l):m=l.replace(this.rules.other.tabCharGlobal,`    `),i.test(l)||a.test(l)||o.test(l)||f.test(l)||t.test(l)||n.test(l))break;if(m.search(this.rules.other.nonSpaceChar)>=d||!l.trim())s+=`
`+m.slice(d);else{if(u||c.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||i.test(c)||a.test(c)||n.test(c))break;s+=`
`+l}u=!l.trim(),r+=p+`
`,e=e.substring(p.length+1),c=m.slice(d)}}i.loose||(o?i.loose=!0:this.rules.other.doubleBlankLine.test(r)&&(o=!0)),i.items.push({type:`list_item`,raw:r,task:!!this.options.gfm&&this.rules.other.listIsTask.test(s),loose:!1,text:s,tokens:[]}),i.raw+=r}let s=i.items.at(-1);if(s)s.raw=s.raw.trimEnd(),s.text=s.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let e of i.items){this.lexer.state.top=!1,e.tokens=this.lexer.blockTokens(e.text,[]);let t=e.tokens[0];if(e.task&&(t?.type===`text`||t?.type===`paragraph`)){e.text=e.text.replace(this.rules.other.listReplaceTask,``),t.raw=t.raw.replace(this.rules.other.listReplaceTask,``),t.text=t.text.replace(this.rules.other.listReplaceTask,``);for(let e=this.lexer.inlineQueue.length-1;e>=0;e--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)){this.lexer.inlineQueue[e].src=this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask,``);break}let n=this.rules.other.listTaskCheckbox.exec(e.raw);if(n){let t={type:`checkbox`,raw:n[0]+` `,checked:n[0]!==`[ ]`};e.checked=t.checked,i.loose?e.tokens[0]&&[`paragraph`,`text`].includes(e.tokens[0].type)&&`tokens`in e.tokens[0]&&e.tokens[0].tokens?(e.tokens[0].raw=t.raw+e.tokens[0].raw,e.tokens[0].text=t.raw+e.tokens[0].text,e.tokens[0].tokens.unshift(t)):e.tokens.unshift({type:`paragraph`,raw:t.raw,text:t.raw,tokens:[t]}):e.tokens.unshift(t)}}else e.task&&=!1;if(!i.loose){let t=e.tokens.filter(e=>e.type===`space`);i.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}}if(i.loose)for(let e of i.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return i}}html(e){let t=this.rules.block.html.exec(e);if(t){let e=gi(t[0]);return{type:`html`,block:!0,raw:e,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:e}}}def(e){let t=this.rules.block.def.exec(e);if(t){let e=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal,` `),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:hi(t[0],`
`),href:n,title:r}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=mi(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,``).split(`|`),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:hi(t[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let e of r)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<n.length;e++)a.header.push({text:n[e],tokens:this.lexer.inline(n[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(mi(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:hi(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:`text`,raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let e=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(e)){if(!this.rules.other.endAngleBracket.test(e))return;let t=hi(e.slice(0,-1),`\\`);if((e.length-t.length)%2==0)return}else{let e=_i(t[2],`()`);if(e===-2)return;if(e>-1){let n=(t[0].indexOf(`!`)===0?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=``}}let n=t[2],r=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(n);e&&(n=e[1],r=e[3])}else r=t[3]?t[3].slice(1,-1):``;return n=n.trim(),this.rules.other.startAngleBracket.test(n)&&(n=this.options.pedantic&&!this.rules.other.endAngleBracket.test(e)?n.slice(1):n.slice(1,-1)),ta(t,{href:n&&n.replace(this.rules.inline.anyPunctuation,`$1`),title:r&&r.replace(this.rules.inline.anyPunctuation,`$1`)},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let e=t[(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal,` `).toLowerCase()];if(!e){let e=n[0].charAt(0);return{type:`text`,raw:e,text:e}}return ta(n,e,n[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(r[1]||r[3])||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=0,c=r[0][0]===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(c.lastIndex=0,t=t.slice(-1*e.length+n);(r=c.exec(t))!==null;){if(!(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6]))continue;if(a=[...i].length,r[3]||r[4]){o+=a;continue}if((r[5]||r[6])&&n%3&&!((n+a)%3)){s+=a;continue}if((o-=a)>0)continue;a=Math.min(a,a+o+s);let t=[...r[0]][0].length,c=e.slice(0,n+r.index+t+a);if(Math.min(n,a)%2){let e=c.slice(1,-1);return{type:`em`,raw:c,text:e,tokens:this.lexer.inlineTokens(e)}}let l=c.slice(2,-2);return{type:`strong`,raw:c,text:l,tokens:this.lexer.inlineTokens(l)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:`br`,raw:t[0]}}del(e,t,n=``){let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim;for(s.lastIndex=0,t=t.slice(-1*e.length+n);(r=s.exec(t))!==null;){if(!(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6])||(a=[...i].length)!==n)continue;if(r[3]||r[4]){o+=a;continue}if((o-=a)>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:t[0],escaped:e}}}},I=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||et,this.options.tokenizer=this.options.tokenizer||new ra,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:P,block:ci.normal,inline:li.normal};this.options.pedantic?(t.block=ci.pedantic,t.inline=li.pedantic):this.options.gfm&&(t.block=ci.gfm,t.inline=this.options.breaks?li.breaks:li.gfm),this.tokenizer.rules=t}static get rules(){return{block:ci,inline:li}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(P.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(P.tabCharGlobal,`    `).replace(P.spaceLine,``));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let i;if(this.options.extensions?.block?.some(n=>(i=n.call({lexer:this},e,t))?(e=e.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.space(e)){e=e.substring(i.raw.length);let n=t.at(-1);i.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(i);continue}if(i=this.tokenizer.code(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.at(-1).src=n.text):t.push(i);continue}if((i=this.tokenizer.fences(e))||(i=this.tokenizer.heading(e))||(i=this.tokenizer.hr(e))||(i=this.tokenizer.blockquote(e))||(i=this.tokenizer.list(e))||(i=this.tokenizer.html(e))){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.def(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.raw,this.inlineQueue.at(-1).src=n.text):this.tokens.links[i.tag]||(this.tokens.links[i.tag]={href:i.href,title:i.title},t.push(i));continue}if((i=this.tokenizer.table(e))||(i=this.tokenizer.lheading(e))){e=e.substring(i.raw.length),t.push(i);continue}let a=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{typeof(r=e.call({lexer:this},n))==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(a=e.substring(0,t+1))}if(this.state.top&&(i=this.tokenizer.paragraph(a))){let r=t.at(-1);n&&r?.type===`paragraph`?(r.raw+=(r.raw.endsWith(`
`)?``:`
`)+i.raw,r.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=r.text):t.push(i),n=a.length!==e.length,e=e.substring(i.raw.length)}else if(i=this.tokenizer.text(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(i)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e,r=null,i;if(this.tokens.links){let e=Object.keys(this.tokens.links);if(e.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(n))!==null;)e.includes(r[0].slice(r[0].lastIndexOf(`[`)+1,-1))&&(n=n.slice(0,r.index)+`[`+`a`.repeat(r[0].length-2)+`]`+n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(n))!==null;)n=n.slice(0,r.index)+`++`+n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(r=this.tokenizer.rules.inline.blockSkip.exec(n))!==null;)i=r[2]?r[2].length:0,n=n.slice(0,r.index+i)+`[`+`a`.repeat(r[0].length-i-2)+`]`+n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let a=!1,o=``,s=1/0;for(;e;){if(e.length<s)s=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}a||(o=``),a=!1;let r;if(this.options.extensions?.inline?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if((r=this.tokenizer.escape(e))||(r=this.tokenizer.tag(e))||(r=this.tokenizer.link(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(r.raw.length);let n=t.at(-1);r.type===`text`&&n?.type===`text`?(n.raw+=r.raw,n.text+=r.text):t.push(r);continue}if((r=this.tokenizer.emStrong(e,n,o))||(r=this.tokenizer.codespan(e))||(r=this.tokenizer.br(e))||(r=this.tokenizer.del(e,n,o))||(r=this.tokenizer.autolink(e))||!this.state.inLink&&(r=this.tokenizer.url(e))){e=e.substring(r.raw.length),t.push(r);continue}let i=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{typeof(r=e.call({lexer:this},n))==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(i=e.substring(0,t+1))}if(r=this.tokenizer.inlineText(i)){e=e.substring(r.raw.length),r.raw.slice(-1)!==`_`&&(o=r.raw.slice(-1)),a=!0;let n=t.at(-1);n?.type===`text`?(n.raw+=r.raw,n.text+=r.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}},ia=class{options;parser;constructor(e){this.options=e||et}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(P.notSpaceStart)?.[0],i=e.replace(P.endingNewline,``)+`
`;return r?`<pre><code class="language-`+fi(r)+`">`+(n?i:fi(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:fi(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${fi(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:n}){let r=this.parser.parseInline(n),i=pi(e);if(i===null)return r;e=i;let a=`<a href="`+e+`"`;return t&&(a+=` title="`+fi(t)+`"`),a+=`>`+r+`</a>`}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=pi(e);if(i===null)return fi(n);e=i;let a=`<img src="${e}" alt="${fi(n)}"`;return t&&(a+=` title="${fi(t)}"`),a+=`>`}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:fi(e.text)}},aa=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return``+e}image({text:e}){return``+e}br(){return``}checkbox({raw:e}){return e}},L=class e{options;renderer;textRenderer;constructor(e){this.options=e||et,this.options.renderer=this.options.renderer||new ia,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new aa}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let e=r,n=this.options.extensions.renderers[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n||``;continue}}let i=r;switch(i.type){case`space`:t+=this.renderer.space(i);break;case`hr`:t+=this.renderer.hr(i);break;case`heading`:t+=this.renderer.heading(i);break;case`code`:t+=this.renderer.code(i);break;case`table`:t+=this.renderer.table(i);break;case`blockquote`:t+=this.renderer.blockquote(i);break;case`list`:t+=this.renderer.list(i);break;case`checkbox`:t+=this.renderer.checkbox(i);break;case`html`:t+=this.renderer.html(i);break;case`def`:t+=this.renderer.def(i);break;case`paragraph`:t+=this.renderer.paragraph(i);break;case`text`:t+=this.renderer.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let e=this.options.extensions.renderers[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e||``;continue}}let a=i;switch(a.type){case`escape`:n+=t.text(a);break;case`html`:n+=t.html(a);break;case`link`:n+=t.link(a);break;case`image`:n+=t.image(a);break;case`checkbox`:n+=t.checkbox(a);break;case`strong`:n+=t.strong(a);break;case`em`:n+=t.em(a);break;case`codespan`:n+=t.codespan(a);break;case`br`:n+=t.br(a);break;case`del`:n+=t.del(a);break;case`text`:n+=t.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},oa=class{options;block;constructor(e){this.options=e||et}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?I.lex:I.lexInline}provideParser(e=this.block){return e?L.parse:L.parseInline}},sa=new class{defaults=_e();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=L;Renderer=ia;TextRenderer=aa;Lexer=I;Tokenizer=ra;Hooks=oa;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)n=n.concat(this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)n=n.concat(this.walkTokens(e.tokens,t));break}case`list`:{let e=r;n=n.concat(this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{let i=e[r].flat(1/0);n=n.concat(this.walkTokens(i,t))}):e.tokens&&(n=n.concat(this.walkTokens(e.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new ia(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n||``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new ra(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new oa;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=oa.passThroughHooks.has(n)?e=>{if(this.defaults.async&&oa.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(this.defaults.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return n.push(r.call(this,e)),t&&(n=n.concat(t.call(this,e))),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return I.lex(e,t??this.defaults)}parser(e,t){return L.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?I.lex:I.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?L.parse:L.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?I.lex:I.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?L.parse:L.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+fi(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function R(e,t){return sa.parse(e,t)}R.options=R.setOptions=function(e){return sa.setOptions(e),R.defaults=sa.defaults,tt(R.defaults),R},R.getDefaults=_e,R.defaults=et,R.use=function(...e){return sa.use(...e),R.defaults=sa.defaults,tt(R.defaults),R},R.walkTokens=function(e,t){return sa.walkTokens(e,t)},R.parseInline=sa.parseInline,R.Parser=L,R.parser=L.parse,R.Renderer=ia,R.TextRenderer=aa,R.Lexer=I,R.lexer=I.lex,R.Tokenizer=ra,R.Hooks=oa,R.parse=R,R.options,R.setOptions,R.use,R.walkTokens,R.parseInline,L.parse,I.lex;function ca(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}var la=class{static parse(e){if(!e.trim().startsWith(`---`))return{frontmatter:null,content:e};let t=e.split(`
`),n=this.findFrontmatterEnd(t);if(n===-1)return{frontmatter:null,content:e};let r=t.slice(1,n),i=t.slice(n+1);return{frontmatter:this.parseFrontmatterLines(r),content:i.join(`
`)}}static findFrontmatterEnd(e){for(let t=1;t<e.length;t++)if(e[t].trim()===`---`)return t;return-1}static parseFrontmatterLines(e){let t={};for(let n of e){let e=n.indexOf(`:`);if(e===-1)continue;let r=n.substring(0,e).trim(),i=n.substring(e+1).trim();t[r]=i.startsWith(`[`)&&i.endsWith(`]`)?i.substring(1,i.length-1).split(`,`).map(e=>e.trim().replace(/^["']|["']$/g,``)).filter(e=>e.length>0):i.replace(/^["']|["']$/g,``)}return t}static renderFrontmatter(e){let t=[];e.title&&typeof e.title==`string`&&t.push(`<h1 class="fm-title">${ca(e.title)}</h1>`);let n=[];if(e.date&&typeof e.date==`string`&&n.push(`<span class="fm-date">${ca(e.date)}</span>`),e.tags&&Array.isArray(e.tags)){let t=e.tags.map(e=>`<span class="fm-tag">${ca(e)}</span>`).join(` `);n.push(`<span class="fm-tags">${t}</span>`)}return n.length>0&&t.push(`<div class="fm-meta">${n.join(` • `)}</div>`),e.summary&&typeof e.summary==`string`&&t.push(`<p class="fm-summary">${ca(e.summary)}</p>`),t.length>0&&t.push(`<hr class="fm-divider">`),t.join(`
`)}},ua=class{static render(e,t=!1){let n=e,r=``;if(t){let t=la.parse(e);n=t.content,t.frontmatter&&(r=la.renderFrontmatter(t.frontmatter))}let i=R.parse(n);return`<div class="markdown-output">${r}${i}</div>`}},z=class{static render(e,t=!1){return ua.render(e,t)}},da=`hunter2`,fa=3e5,pa=new Set([`about`,`portfolio`,`blog`,`contact`,`settings`]);function ma(e,t,n,r){let i=[],a=n.getAlias(e);if(a&&(i.push(`${e}: aliased to ${a}`),!r))return{output:i.join(`
`)};if(t.getCommandNames().includes(e.toLowerCase())){let t=pa.has(e.toLowerCase())?`/usr/local/bin/${e}`:`/usr/bin/${e}`;i.push(t)}return i.length===0?{output:`which: ${e}: command not found`,error:!0}:{output:i.join(`
`)}}function ha(e,t){if(!t)return e.toString();let n=[`B`,`K`,`M`,`G`,`T`],r=e,i=0;for(;r>=1024&&i<n.length-1;)r/=1024,i++;return`${i===0?r.toString():r.toFixed(1)}${n[i]}`}function ga(e){return`${[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`][e.getMonth()]} ${e.getDate().toString().padStart(2,` `)} ${e.getHours().toString().padStart(2,`0`)}:${e.getMinutes().toString().padStart(2,`0`)}`}function _a(e,t){let n=e.permissions??`-rw-r--r--`,r=e.owner??A.username,i=ha(e.size??0,t),a=ga(e.modifiedTime??new Date),o=e.name;return`${n}  1 ${r}  staff  ${i.padStart(6,` `)} ${a} ${o}`}function eo(e){let t=e.reduce((e,t)=>e+(t.size??0),0);return Math.ceil(t/512)}var to=`Usage: mkdir [OPTION]... DIRECTORY...

Description:
  Create directories in the filesystem

Options:
  -p                   Create parent directories as needed
  --help               Display this help and exit

Examples:
  mkdir mydir          # Create a directory
  mkdir -p a/b/c       # Create nested directories
  mkdir dir1 dir2      # Create multiple directories`,no=`Usage: rm [OPTION]... FILE...

Description:
  Remove files or directories from the filesystem

Options:
  -r, -R, --recursive  Remove directories and their contents recursively
  -f, --force          Ignore nonexistent files, never prompt
  --help               Display this help and exit

Examples:
  rm file.txt          # Remove a file
  rm -r mydir          # Remove a directory and its contents
  rm -f missing.txt    # No error if file doesn't exist
  rm -rf /             # Don't try this at home`,ro=`Usage: rmdir DIRECTORY...

Description:
  Remove empty directories from the filesystem

Options:
  --help               Display this help and exit

Examples:
  rmdir mydir          # Remove an empty directory
  rmdir dir1 dir2      # Remove multiple empty directories`,B=class{static makeCommandsClickable(e,t){let n=new Set(t);return e.replace(/<code>([^<]+)<\/code>/g,(e,t)=>{let r=t.trim();return n.has(r)?`<a data-command="${r}" class="command-link"><code>${r}</code></a>`:e})}static formatClickableTag(e,t){return`<button data-command="${t} --tags ${e}" class="tag-link">${e}</button>`}static formatPortfolioList(e,t){return`${t?`# Portfolio - Tag: ${t}`:`# Portfolio`}

${e.map((e,t)=>{let n=e.tags?.map(e=>this.formatClickableTag(e,`portfolio`)).join(` `)??``,r=n?`

**Tags:** ${n}`:``;return`### <a href="/portfolio/${e.id}" data-command="portfolio ${e.id}">${t+1}. ${e.title} (${e.year})</a>

${e.summary}${r}
`}).join(`

---

`)}${t?`

---

<a href="/portfolio" data-command="portfolio">← Back to All Projects</a>`:`

---

**Filter by tag:** Type \`portfolio --tags <tag>\` or \`portfolio --tags\` to list all tags`}`}static formatPortfolioDetail(e){let t=e.technologies.join(`, `),n=e.impact?`**Impact:** ${e.impact}

`:``,r=e.tags?.map(e=>this.formatClickableTag(e,`portfolio`)).join(` `)??``,i=r?`**Tags:** ${r}

`:``;return`# ${e.title}

**Year:** ${e.year}

${e.description}

**Technologies:** ${t}

${n}${i}---

<a href="/portfolio" data-command="portfolio">← Back to Portfolio</a>`}static formatBlogList(e,t){return`${t?`# Blog Posts - Tag: ${t}`:`# Blog Posts`}

${e.map((t,n)=>{let r=t.tags.map(e=>this.formatClickableTag(e,`blog`)).join(` `),i=e.length-n;return`### <a href="/blog/${t.id}" data-command="blog ${t.id}">${i}. ${t.title}</a>

**Date:** ${t.date}

${t.summary}

**Tags:** ${r}
`}).join(`

---

`)}${t?`

---

<a href="/blog" data-command="blog">← Back to All Posts</a>`:`

---

**Filter by tag:** Type \`blog --tags <tag>\` or \`blog --tags\` to list all tags`}`}static formatBlogPost(e){let t=e.tags.map(e=>this.formatClickableTag(e,`blog`)).join(` `);return`# ${e.title}

**Date:** ${e.date}

---

${e.content}

---

**Tags:** ${t}

<a href="/blog" data-command="blog">← Back to Blog</a>`}static formatPostedLinks(e){if(!e||e.length===0)return{badges:``,links:``};let t=e.map(e=>e.platform).join(` · `),n=e.map(e=>`<a href="${e.url}" target="_blank" rel="noopener noreferrer">${e.platform} →</a>`).join(` · `);return{badges:` · ${t}`,links:`

**Posted on:** ${n}`}}static formatPostList(e,t){return`${t?`# Posts - Tag: ${t}`:`# Posts`}

${e.map((t,n)=>{let r=t.tags.map(e=>this.formatClickableTag(e,`posts`)).join(` `),i=e.length-n,{badges:a,links:o}=this.formatPostedLinks(t.posted);return`### <a href="/posts/${t.id}" data-command="posts ${t.id}">${i}. ${t.title}</a>

**${t.date}**${a}

${t.content}${o}

**Tags:** ${r}
`}).join(`

---

`)}${t?`

---

<a href="/posts" data-command="posts">← Back to All Posts</a>`:`

---

**Filter by tag:** Type \`posts --tags <tag>\` or \`posts --tags\` to list all tags`}`}static formatPostDetail(e){let t=e.tags.map(e=>this.formatClickableTag(e,`posts`)).join(` `),{badges:n,links:r}=this.formatPostedLinks(e.posted);return`# ${e.title}

**${e.date}**${n}

---

${e.content}${r}

---

**Tags:** ${t}

<a href="/posts" data-command="posts">← Back to Posts</a>`}};function io(e){let t=e.split(`
`);if(t[0]?.trim()!==`---`)throw Error(`Invalid frontmatter: must start with ---`);let n=-1;for(let e=1;e<t.length;e++)if(t[e].trim()===`---`){n=e;break}if(n===-1)throw Error(`Invalid frontmatter: no closing ---`);return{frontmatterLines:t.slice(1,n),markdown:t.slice(n+1).join(`
`).trim()}}function ao(e){return e.replace(/^["']|["']$/g,``)}function oo(e){return e.startsWith(`[`)&&e.endsWith(`]`)?e.substring(1,e.length-1).split(`,`).map(e=>ao(e.trim())).filter(e=>e.length>0):ao(e)}function so(e){let t={};for(let n of e){let e=n.indexOf(`:`);if(e===-1)continue;let r=n.substring(0,e).trim();t[r]=oo(n.substring(e+1).trim())}return t}function co(e){return e.replace(/^\d{4}-\d{2}-\d{2}-(\d{2}-)?/,``).replace(/\.md$/,``)}function lo(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.title==`string`&&typeof t.date==`string`&&typeof t.summary==`string`&&Array.isArray(t.tags)&&t.tags.every(e=>typeof e==`string`)}var uo=class{static parseFrontmatter(e){let{frontmatterLines:t,markdown:n}=io(e),r=so(t);if(!lo(r)){let e=[];throw r.title||e.push(`title`),r.date||e.push(`date`),r.summary||e.push(`summary`),Array.isArray(r.tags)||e.push(`tags`),Error(`Invalid blog frontmatter: missing or invalid fields: ${e.join(`, `)}`)}return{frontmatter:r,markdown:n}}static parseBlogPost(e,t){let{frontmatter:n,markdown:r}=this.parseFrontmatter(t);return{id:co(e),title:n.title,date:n.date,summary:n.summary,content:r,tags:n.tags}}static getIdFromFilename(e){return co(e)}};function fo(e){return{output:z.render(e),html:!0,scrollBehavior:`top`}}function po(e,t){let{name:n,pluralNoun:r}=t;return{name:n,description:t.description,execute:(i,a)=>{let o=new D(i);if(o.hasFlag(`help`))return{output:t.help};try{let i=e.list(t.dir).filter(e=>e.endsWith(`.md`)).sort().reverse(),a=o.getFlag(`tags`),s=o.hasFlag(`tags`),c=o.getPositional(0),l=i.map(n=>t.parse(n,e.readFile(`${t.dir}/${n}`)));if(l.length===0&&!s&&!c)return fo(`# ${t.heading}

${t.emptyMessage}`);if(s&&(typeof a==`boolean`||!a)){let e=new Map;l.forEach(t=>t.tags?.forEach(t=>e.set(t,(e.get(t)??0)+1)));let i=Array.from(e.keys()).sort();if(i.length===0)return fo(`# ${t.tagsHeading}

${pe.NO_TAGS_AVAILABLE}`);let a=i.map(r=>{let i=e.get(r)??0;return`- <button data-command="${n} --tags ${r}" class="tag-link">${r}</button> (${i} ${t.countNoun}${i===1?``:`s`})`}).join(`
`);return fo(`# ${t.tagsHeading}

${a}

---

**Usage:** Type \`${n} --tags <tag>\` to filter ${r}`)}if(c){let e=parseInt(c,10),i=!isNaN(e)&&e>0&&e<=l.length?l[l.length-e]:l.find(e=>e.id===c);return i?fo(t.formatDetail(i)):{output:`${t.notFoundLabel} '${c}' not found.
Use '${n}' to list all ${r}.
Try '${n} --help' for more information`,error:!0}}let u=l,d=typeof a==`string`?a:void 0;if(d&&(u=l.filter(e=>e.tags.some(e=>e.toLowerCase()===d.toLowerCase())),u.length===0)){let e=Array.from(l.flatMap(e=>e.tags??[]).reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map).entries()).sort((e,t)=>t[1]-e[1]).slice(0,5).map(([e])=>e),i=e.length>0?`
Try one of these tags: ${e.join(`, `)}`:``;return{output:`No ${t.filterMissLabel} found with tag '${d}'.${i}
Use '${n}' to see all ${r}.`,error:!1}}return fo(t.formatList(u,d))}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}var mo=class{static parse(e){let t=[],n=e.split(`
`),r=null,i=null,a=[],o=/^## \[([^\]]+)\] - (\d{4}-\d{2}-\d{2})/,s=/^### (\w+)/,c=/^- (.+)/;for(let e of n){let n=o.exec(e);if(n){r&&(r.rawContent=a.join(`
`).trim(),t.push(r)),r={version:n[1],date:n[2],sections:{},rawContent:``},i=null,a=[e];continue}r&&a.push(e);let l=s.exec(e);if(l&&r){i=l[1],r.sections[i]=[];continue}let u=c.exec(e);u&&r&&i&&r.sections[i].push(u[1])}return r&&(r.rawContent=a.join(`
`).trim(),t.push(r)),t}static getVersion(e,t){return e.find(e=>e.version===t)}static getByIndex(e,t){if(!(t<1||t>e.length))return e[t-1]}static formatEntry(e){let t=[];t.push(`## Version ${e.version}`),t.push(`*Released: ${e.date}*`),t.push(``);for(let[n,r]of Object.entries(e.sections)){t.push(`### ${n}`);for(let e of r)t.push(`- ${e}`);t.push(``)}return t.join(`
`)}static formatEntries(e){return`# Changelog

All notable changes to this project are documented here.

---

`+e.map(e=>this.formatEntry(e)).join(`
---

`)}},ho=[{command:`polartetris`,title:`Polar Tetris`,description:`Tetris on a polar (radial) grid — pieces fall inward along concentric rings.`},{command:`life`,title:`Conway's Game of Life`,description:`A zero-player cellular automaton — watch patterns evolve across the grid.`}];function go(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&typeof t.title==`string`&&typeof t.summary==`string`&&typeof t.year==`string`&&typeof t.order==`number`&&Array.isArray(t.technologies)&&t.technologies.every(e=>typeof e==`string`)&&(t.impact===void 0||typeof t.impact==`string`)&&(t.tags===void 0||Array.isArray(t.tags)&&t.tags.every(e=>typeof e==`string`))}var _o=class{static parseFrontmatter(e){let{frontmatterLines:t,markdown:n}=io(e),r=so(t);if(typeof r.order==`string`){let e=Number(r.order);isNaN(e)||(r.order=e)}if(!go(r)){let e=[];throw r.id||e.push(`id`),r.title||e.push(`title`),r.summary||e.push(`summary`),r.year||e.push(`year`),typeof r.order!=`number`&&e.push(`order`),Array.isArray(r.technologies)||e.push(`technologies`),Error(`Invalid portfolio frontmatter: missing or invalid fields: ${e.join(`, `)}`)}return{frontmatter:r,markdown:n}}static parseProject(e,t){let{frontmatter:n,markdown:r}=this.parseFrontmatter(t);return{id:n.id||e.replace(/\.md$/,``),title:n.title,summary:n.summary,description:r,technologies:n.technologies,impact:n.impact,year:n.year,order:n.order,tags:n.tags}}static getIdFromFilename(e){return e.replace(/\.md$/,``)}};function es(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.title==`string`&&typeof t.date==`string`&&Array.isArray(t.tags)&&t.tags.every(e=>typeof e==`string`)}function ts(e){let t=[],n=null;for(let r of e){let e=r.trim();if(e.startsWith(`- `)){n?.platform&&n?.url&&t.push({platform:n.platform,url:n.url}),n={};let r=e.substring(2).trim(),i=r.indexOf(`:`);if(i!==-1){let e=r.substring(0,i).trim(),t=r.substring(i+1).trim().replace(/^["']|["']$/g,``);e===`platform`&&(n.platform=t),e===`url`&&(n.url=t)}}else if(n){let t=e.indexOf(`:`);if(t!==-1){let r=e.substring(0,t).trim(),i=e.substring(t+1).trim().replace(/^["']|["']$/g,``);r===`platform`&&(n.platform=i),r===`url`&&(n.url=i)}}}return n?.platform&&n?.url&&t.push({platform:n.platform,url:n.url}),t}var ns=class{static parseFrontmatter(e){let{frontmatterLines:t,markdown:n}=io(e),r={},i=0;for(;i<t.length;){let e=t[i],n=e.indexOf(`:`);if(n===-1){i++;continue}let a=e.substring(0,n).trim(),o=e.substring(n+1).trim();if(a===`posted`&&o===``){let e=[];for(i++;i<t.length;){let n=t[i];if(/^\s+(- |[\w])/.exec(n))e.push(n),i++;else break}r[a]=ts(e)}else r[a]=oo(o),i++}if(!es(r)){let e=[];throw r.title||e.push(`title`),r.date||e.push(`date`),Array.isArray(r.tags)||e.push(`tags`),Error(`Invalid post frontmatter: missing or invalid fields: ${e.join(`, `)}`)}return{frontmatter:r,markdown:n}}static parsePost(e,t){let{frontmatter:n,markdown:r}=this.parseFrontmatter(t);return{id:this.getIdFromFilename(e),title:n.title,date:n.date,content:r,tags:n.tags,...n.posted&&n.posted.length>0&&{posted:n.posted}}}static getIdFromFilename(e){return co(e)}};function rs(e,t){var n;let r=e.loadSettings();return`<aside class="settings-panel" role="complementary" aria-label="Terminal settings" data-settings-panel="true"><h2>Terminal Settings</h2><section class="settings-section"><h3>Color Theme</h3>${is(t.getPresets(),r.theme.preset)}</section><section class="settings-section"><details ${r.theme.preset===`custom`?`open`:``}><summary>Advanced: Custom Colors</summary>${as(r.theme.customColors)}</details></section><section class="settings-section"><h3>Font</h3>${os(r.font)}</section><section class="settings-section"><h3>Effects</h3>${n=r.effects,`<div class="setting-group"><label><input type="checkbox" ${n.scanLines?`checked`:``} data-command-template="settings set scan-lines" data-setting-type="scan-lines"/>Scan Lines</label></div><div class="setting-group"><label><input type="checkbox" ${n.glow?`checked`:``} data-command-template="settings set glow" data-setting-type="glow"/>Glow Effect</label></div><div class="setting-group"><label><input type="checkbox" ${n.border?`checked`:``} data-command-template="settings set border" data-setting-type="border"/>Page Border</label></div><div class="setting-group"><label>Animation Speed: <span id="animation-speed-value">${n.animationSpeed}x</span></label><input type="range" min="0.5" max="2.0" step="0.1" value="${n.animationSpeed}" aria-label="Animation speed" aria-valuemin="0.5" aria-valuemax="2" aria-valuenow="${n.animationSpeed}" aria-valuetext="${n.animationSpeed} times speed" data-command-template="settings set animation-speed" data-setting-type="animation-speed"/></div><div class="setting-group"><label><input type="checkbox" ${n.soundEffects?`checked`:``} data-command-template="settings set sound-effects" data-setting-type="sound-effects"/>Sound Effects (future feature)</label></div>`}</section><section class="settings-section"><h3>Screensaver</h3>${ss(r.screensaver)}</section><div class="settings-actions"><button data-command="settings reset" class="btn-reset">Reset to Defaults</button></div></aside>`}function is(e,t){return`<div class="theme-buttons-container">`+e.map(e=>`<button class="theme-button ${e.name===t?`active`:``}" data-command="settings set theme ${e.name}" data-theme="${e.name}" style="background: ${e.colors[`--terminal-bg`]}; color: ${e.colors[`--terminal-accent`]}; border-color: ${e.colors[`--terminal-accent`]};"><span class="theme-preview" style="background: ${e.colors[`--terminal-accent`]}"></span>${e.displayName}</button>`).join(``)+`</div>`}function as(e){return[{key:`--terminal-bg`,label:`Background`,prop:`background`},{key:`--terminal-bg-secondary`,label:`BG (Secondary)`,prop:`backgroundSecondary`},{key:`--terminal-fg`,label:`Foreground`,prop:`foreground`},{key:`--terminal-accent`,label:`Accent`,prop:`accent`},{key:`--terminal-dim`,label:`Dim`,prop:`dim`},{key:`--terminal-error`,label:`Error`,prop:`error`},{key:`--terminal-cursor`,label:`Cursor`,prop:`cursor`}].map(t=>{let n=e?.[t.prop]??(typeof window<`u`?getComputedStyle(document.documentElement).getPropertyValue(t.key).trim():`#000000`);return`<div class="color-picker-group"><label>${t.label}</label><input type="color" value="${n}" data-command-template="settings set color ${t.key}" data-color-var="${t.key}"/><span class="color-value">${e?.[t.prop]??`default`}</span></div>`}).join(``)}function os(e){return`<div class="setting-group"><label>Font Size: <span id="font-size-value">${e.size}px</span></label><input type="range" min="8" max="24" step="1" value="${e.size}" aria-label="Font size" aria-valuemin="8" aria-valuemax="24" aria-valuenow="${e.size}" aria-valuetext="${e.size} pixels" data-command-template="settings set font-size" data-setting-type="font-size"/></div><div class="setting-group"><label>Font Family</label><select aria-label="Font family" data-command-template="settings set font-family" data-setting-type="font-family">${[`Fira Code`,`JetBrains Mono`,`Cascadia Code`,`Menlo`,`Monaco`,`Courier New`,`monospace`].map(t=>`<option value="${t}" ${t===e.family?`selected`:``}>${t}</option>`).join(``)}</select></div>`}function ss(e){return`<div class="setting-group"><label><input type="checkbox" ${e.enabled?`checked`:``} data-command-template="settings set screensaver-enabled" data-setting-type="screensaver-enabled"/>Enable Screensaver</label></div><div class="setting-group"><label>Timeout: <span id="screensaver-timeout-value">${e.timeoutMinutes}min</span></label><input type="range" min="1" max="60" step="1" value="${e.timeoutMinutes}" aria-label="Screensaver timeout" aria-valuemin="1" aria-valuemax="60" aria-valuenow="${e.timeoutMinutes}" aria-valuetext="${e.timeoutMinutes} minutes" data-command-template="settings set screensaver-timeout" data-setting-type="screensaver-timeout"/></div><div class="setting-group"><label>Screensaver Type</label><select aria-label="Screensaver type" data-command-template="settings set screensaver-type" data-setting-type="screensaver-type">${[{value:`matrix`,label:`Matrix Digital Rain`},{value:`life`,label:`Conway's Game of Life`}].map(t=>`<option value="${t.value}" ${t.value===e.activeScreensaver?`selected`:``}>${t.label}</option>`).join(``)}</select></div>`}function cs(e,t){let n=ds(e,t);return{output:z.render(n),html:!0}}function ls(e,t,n){let r=e.getPositional(1),i=e.getPositional(2);if(!r||r!==`color`&&!i)return{output:`Usage: settings set <setting> <value>
Try 'settings --help' for more information`,error:!0};try{switch(r){case`theme`:{let e=[`green`,`yellow`,`white`,`light-blue`,`paper`,`dc`];return e.includes(i)?(t.setSetting(`theme`,{preset:i}),n.applyTheme(i),V(),{output:`Theme changed to: ${i}`}):{output:`Invalid theme: ${i}. Available: ${e.join(`, `)}`,error:!0}}case`color`:{let t=[`terminal-bg`,`terminal-fg`,`terminal-accent`,`terminal-dim`,`terminal-error`,`terminal-cursor`,`terminal-bg-secondary`],r,i;for(let n of t){let t=e.getFlag(n);if(t&&typeof t==`string`){r=`--`+n,i=t;break}}if(!r||!i)return{output:`Usage: settings set color <variable> <value>
Example: settings set color --terminal-accent #ff0000`,error:!0};let a={[r]:i};return n.applyCustomColors(a),V(),{output:`Color ${r} set to ${i}`}}case`font-size`:case`fontSize`:{if(!i)return{output:`Font size value required`,error:!0};let e=parseInt(i,10);return isNaN(e)?{output:`Font size must be a number (8-24)`,error:!0}:(t.setFontSize(e),fs(t),V(),{output:`Font size set to: ${e}px`})}case`font-family`:case`fontFamily`:{if(!i)return{output:`Font family value required`,error:!0};let e=[`Fira Code`,`JetBrains Mono`,`Cascadia Code`,`Menlo`,`Monaco`,`Courier New`,`monospace`];return e.includes(i)?(t.setFontFamily(i),fs(t),V(),{output:`Font family set to: ${i}`}):{output:`Invalid font family: ${i}. Available: ${e.join(`, `)}`,error:!0}}case`scan-lines`:case`scanLines`:{if(!i)return{output:`Scan lines value required (on/off)`,error:!0};if(i!==`on`&&i!==`off`)return{output:`Scan lines must be "on" or "off"`,error:!0};let e=i===`on`;return t.setScanLines(e),ps(e),V(),{output:`Scan lines: ${i}`}}case`glow`:{if(!i)return{output:`Glow value required (on/off)`,error:!0};if(i!==`on`&&i!==`off`)return{output:`Glow must be "on" or "off"`,error:!0};let e=i===`on`;return t.setGlow(e),ms(e),V(),{output:`Glow: ${i}`}}case`border`:{if(!i)return{output:`Border value required (on/off)`,error:!0};if(i!==`on`&&i!==`off`)return{output:`Border must be "on" or "off"`,error:!0};let e=i===`on`;return t.setBorder(e),hs(e),V(),{output:`Border: ${i}`}}case`animation-speed`:case`animationSpeed`:{if(!i)return{output:`Animation speed value required`,error:!0};let e=parseFloat(i);return isNaN(e)?{output:`Animation speed must be a number (0.5-2.0)`,error:!0}:(t.setAnimationSpeed(e),gs(e),V(),{output:`Animation speed set to: ${e}x`})}case`sound-effects`:case`sound`:{if(!i)return{output:`Sound effects value required (on/off)`,error:!0};if(i!==`on`&&i!==`off`)return{output:`Sound effects must be "on" or "off"`,error:!0};let e=i===`on`;return t.setSoundEffects(e),V(),{output:`Sound effects: ${i}`}}case`autoscroll`:case`auto-scroll`:case`autoScroll`:{if(!i)return{output:`Autoscroll value required (on/off)`,error:!0};if(i!==`on`&&i!==`off`)return{output:`Autoscroll must be "on" or "off"`,error:!0};let e=i===`on`;return t.setAutoScrollBehavior(e),V(),{output:`Autoscroll: ${i} - ${e?`Long content (>50 lines) scrolls to command line`:`All content scrolls to bottom`}`}}case`prompt`:return i?(t.setPromptFormat(i),V(),{output:`Prompt format set to: ${i}`}):{output:`Prompt format value required`,error:!0};case`screensaver-enabled`:case`screensaverEnabled`:{if(!i)return{output:`Screensaver enabled value required (on/off)`,error:!0};if(i!==`on`&&i!==`off`)return{output:`Screensaver enabled must be "on" or "off"`,error:!0};let e=i===`on`;return t.setScreensaverEnabled(e),V(),{output:`Screensaver: ${i}`}}case`screensaver-timeout`:case`screensaverTimeout`:{if(!i)return{output:`Screensaver timeout value required (1-60 minutes)`,error:!0};let e=parseInt(i,10);return isNaN(e)||e<1||e>60?{output:`Screensaver timeout must be between 1 and 60 minutes`,error:!0}:(t.setScreensaverTimeout(e),V(),{output:`Screensaver timeout set to: ${e} minutes`})}case`screensaver-type`:case`screensaverType`:{if(!i)return{output:`Screensaver type value required`,error:!0};let e=[`matrix`,`life`];return e.includes(i)?(t.setActiveScreensaver(i),V(),{output:`Screensaver type set to: ${i}`}):{output:`Invalid screensaver type: ${i}. Available: ${e.join(`, `)}`,error:!0}}default:return{output:`Unknown setting: ${r}. Available: theme, color, font-size, font-family, scan-lines, glow, border, animation-speed, sound-effects, autoscroll, prompt, screensaver-enabled, screensaver-timeout, screensaver-type`,error:!0}}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}function us(e,t){return e.reset(),t.applyCurrentTheme(),fs(e),ps(e.getScanLines()),ms(e.getGlow()),hs(e.getBorder()),gs(e.getAnimationSpeed()),V(),{output:`Settings reset to defaults.`}}function ds(e,t){let n=e.loadSettings(),r=t.getPresets();return`# Terminal Settings

## Current Configuration

### Theme
**${n.theme.preset===`custom`?`Custom`:r.find(e=>e.name===n.theme.preset)?.displayName??n.theme.preset}**

### Font
- **Size:** ${n.font.size}px
- **Family:** ${n.font.family}

### Prompt
- **Format:** \`${n.prompt.format}\`

### Effects
- **Scan Lines:** ${n.effects.scanLines?`Enabled`:`Disabled`}
- **Glow:** ${n.effects.glow?`Enabled`:`Disabled`}
- **Border:** ${n.effects.border?`Enabled`:`Disabled`}
- **Animation Speed:** ${n.effects.animationSpeed}x
- **Sound Effects:** ${n.effects.soundEffects?`Enabled`:`Disabled`}
- **Autoscroll:** ${n.effects.autoScrollBehavior?`Enabled (smart)`:`Disabled (classic)`}

## Available Themes

${r.map(e=>`- **${e.name}**: ${e.displayName}`).join(`
`)}

## Usage Examples

\`\`\`bash
settings set theme green            # Change to green theme
settings set theme yellow           # Change to yellow theme
settings set font-size 16           # Set font to 16px
settings set font-family Monaco     # Change font family
settings set scan-lines off         # Disable scan lines
settings set glow off               # Disable glow effect
settings set border on              # Enable page border
settings set animation-speed 1.5    # Speed up animations
settings set autoscroll on          # Smart scroll for long content
settings set autoscroll off         # Classic scroll to bottom
settings reset                      # Reset all to defaults
\`\`\`

For custom colors:
\`\`\`bash
settings set color --terminal-accent #ff0000
\`\`\`

For custom prompt (bash-style escapes supported):
\`\`\`bash
settings set prompt "\\\\u@\\\\h:\\\\W\\\\$ "    # user@host:lastdir$
settings set prompt "\\\\W\\\\$ "              # lastdir$ (minimal)
settings set prompt "[\\\\u] \\\\W> "          # [user] lastdir>
\`\`\`

Available prompt escapes:
- \\\\u = username
- \\\\h = hostname
- \\\\w = full working directory
- \\\\W = last directory name only
- \\\\$ = $ (or # if root)
- \\\\t = current time (24-hour HH:MM:SS)
- \\\\d = current date
`}function fs(e){let t=e.getSetting(`font`);typeof document<`u`&&(document.documentElement.style.setProperty(`--terminal-font-size`,`${t.size}px`),document.documentElement.style.setProperty(`--terminal-font-family`,t.family))}function ps(e){typeof document<`u`&&(e?document.body.classList.remove(`no-scan-lines`):document.body.classList.add(`no-scan-lines`))}function ms(e){typeof document<`u`&&(e?document.body.classList.remove(`no-glow`):document.body.classList.add(`no-glow`))}function hs(e){typeof document<`u`&&(e?document.body.classList.add(`border-enabled`):document.body.classList.remove(`border-enabled`))}function gs(e){typeof document<`u`&&document.documentElement.style.setProperty(`--terminal-animation-speed`,e.toString())}function V(){if(typeof document<`u`){let e=new CustomEvent(`settings-changed`);document.dispatchEvent(e)}}function _s(e){let t=[{type:`bios`,text:`PHOENIX BIOS v4.0 Release 6.0`},{type:`bios`,text:`Copyright 1985-2025 Phoenix Technologies Ltd.`},{type:`bios`,text:`CPU: JavaScript V8 Engine @ ∞ GHz`},{type:`bios`,text:`Memory Test: 16384 MB OK`},{type:`bios`,text:`Detecting IDE drives...`},{type:`bios`,text:`  Primary Master: Virtual SSD 256GB`},{type:`kernel`,text:`Loading kernel...`},{type:`kernel`,text:`[    0.000000] Linux version 6.8.0-${A.username} (${A.username}@${A.domain})`},{type:`kernel`,text:`[    0.000001] Command line: BOOT_IMAGE=/vmlinuz-6.8.0-${A.username} root=/dev/sda1`},{type:`kernel`,text:`[    0.123456] Calibrating delay loop... 7999.99 BogoMIPS (lpj=15999984)`},{type:`kernel`,text:`[    0.234567] Memory: 16384MB available`},{type:`kernel`,text:`[    0.345678] CPU: JavaScript Virtual CPU`},{type:`kernel`,text:`[    0.456789] Mounting root filesystem...`},{type:`ok`,text:`Started System Logging Service`},{type:`ok`,text:`Started Journal Service`},{type:`ok`,text:`Started D-Bus System Message Bus`},{type:`ok`,text:`Reached target Local File Systems`},{type:`ok`,text:`Started Network Manager`},{type:`failed`,text:`Started Bluetooth Service (no adapter found)`},{type:`ok`,text:`Started Login Service`},{type:`ok`,text:`Started OpenSSH Server`},{type:`ok`,text:`Started Docker Container Runtime`},{type:`ok`,text:`Started Code Editor Process`},{type:`ok`,text:`Started Terminal Emulator`},{type:`ok`,text:`Reached target Multi-User System`},{type:`info`,text:`${A.domain} login: ${A.username}`},{type:`info`,text:`Password: ********`},{type:`welcome`,text:`Welcome to ${A.domain}!`},{type:`info`,text:`Type 'help' for available commands.`}];return e?[{type:`bios`,text:`PHOENIX BIOS v4.0`},{type:`bios`,text:`Memory Test: 16384 MB OK`},{type:`kernel`,text:`Loading kernel...`},{type:`kernel`,text:`[    0.000000] Linux version 6.8.0-${A.username}`},{type:`ok`,text:`Started System Logging Service`},{type:`ok`,text:`Started Network Manager`},{type:`ok`,text:`Started Terminal Emulator`},{type:`ok`,text:`Reached target Multi-User System`},{type:`welcome`,text:`Welcome to ${A.domain}!`}]:t}function ec(e,t=0){let n=_s(e),r=e?80:120,i=0;return{html:n.map((e,n)=>{let a=t+n*r,o=`boot-line boot-line-${e.type}`,s=e.text.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);return e.type===`welcome`&&(i=a),`<div class="${o}" style="animation-delay: ${a}ms;">${s}</div>`}).join(`
`),welcomeDelay:i}}var tc={name:`boot`,description:`Display simulated Linux boot sequence`,execute:(e,t)=>{let n=new D(e);if(n.hasFlag(`help`))return{output:`Usage: boot [options]

Display a simulated Linux boot sequence with BIOS POST,
kernel loading, and service startup messages.

Options:
  --fast     Show abbreviated boot sequence
  --help     Display this help message

Examples:
  boot           # Show full boot sequence
  boot --fast    # Show quick boot sequence

Note: Messages appear with timed animation. Scroll or type to stop.`};let{html:r,welcomeDelay:i}=ec(n.hasFlag(`fast`));return{output:`<div class="boot-sequence boot-startup" data-boot-type="boot">
${r}
</div>`,html:!0,clearBefore:!0,fullscreen:!0,fullscreenDuration:i,scrollBehavior:`top`}}},nc=[{code:`SYSTEM_THREAD_EXCEPTION_NOT_HANDLED`,description:`A system thread generated an exception that was not handled.`},{code:`DRIVER_IRQL_NOT_LESS_OR_EQUAL`,description:`A driver attempted to access a pageable memory at an inappropriate IRQL.`},{code:`KERNEL_DATA_INPAGE_ERROR`,description:`The requested page of kernel data from the paging file could not be read.`},{code:`PAGE_FAULT_IN_NONPAGED_AREA`,description:`Invalid system memory has been referenced.`},{code:`CRITICAL_PROCESS_DIED`,description:`A critical system process died unexpectedly.`}],rc={name:`bsod`,description:`Display a fake Windows Blue Screen of Death`,execute:(e,t)=>{let n=new D(e);if(n.hasFlag(`help`)||n.hasFlag(`h`))return{output:`Usage: bsod [options]

Display a fake Windows Blue Screen of Death. Supports two styles:
- Modern (default): Windows 10/11 style with animated progress counter
- Classic: Windows XP/NT style with technical text and blinking cursor

Options:
  --classic         Use Windows XP/NT style BSOD
  --reason <text>   Custom error description
  --error <index>   Select specific error code (0-${nc.length-1})
  --help, -h        Display this help message

Error codes:
${nc.map((e,t)=>`  ${t}: ${e.code}`).join(`
`)}

Examples:
  bsod                     # Modern style with random error
  bsod --classic           # Classic style with random error
  bsod --error 2           # Use specific error code
  bsod --reason "Custom"   # Custom error description

Note: Click anywhere or press any key to dismiss the BSOD.`};let r=n.hasFlag(`classic`),i=n.getFlag(`reason`),a=n.getFlag(`error`),o=nc[Math.floor(Math.random()*nc.length)];if(a!==void 0&&a!==!0){let e=parseInt(String(a),10);!isNaN(e)&&e>=0&&e<nc.length&&(o=nc[e])}let s=typeof i==`string`?i:o.description;return{output:r?function(e,t){let n=[`0x0000007E`,`0xC0000005`,`0xBF8B4C62`,`0x00000000`,`0xBF8B4C62`];return`<div class="bsod-overlay bsod-classic" data-bsod="true" data-bsod-style="classic">
  <div class="bsod-classic-content">
    <p>A problem has been detected and Windows has been shut down to prevent damage to your computer.</p>
    <br>
    <p>${ca(e)}</p>
    <br>
    <p>${ca(t)}</p>
    <br>
    <p>If this is the first time you've seen this Stop error screen, restart your computer. If this screen appears again, follow these steps:</p>
    <br>
    <p>Check to make sure any new hardware or software is properly installed. If this is a new installation, ask your hardware or software manufacturer for any Windows updates you might need.</p>
    <br>
    <p>If problems continue, disable or remove any newly installed hardware or software. Disable BIOS memory options such as caching or shadowing. If you need to use Safe Mode to remove or disable components, restart your computer, press F8 to select Advanced Startup Options, and then select Safe Mode.</p>
    <br>
    <p>Technical information:</p>
    <br>
    <p>*** STOP: ${n[0]} (${n[1]}, ${n[2]}, ${n[3]}, ${n[4]})</p>
    <br>
    <br>
    <p>*** DARINCHAMBERS.SYS - Address ${n[2]} base at BF800000, DateStamp 4802539d</p>
    <br>
    <p>Beginning dump of physical memory</p>
    <p>Physical memory dump complete.</p>
    <p>Contact your system administrator or technical support group for further assistance.</p>
    <br>
    <p class="bsod-classic-cursor" data-bsod-cursor>_</p>
  </div>
</div>`}(o.code,s):function(e,t){return`<div class="bsod-overlay bsod-modern" data-bsod="true" data-bsod-style="modern">
  <div class="bsod-content">
    <div class="bsod-emoticon">:(</div>
    <div class="bsod-message">
      Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you.
    </div>
    <div class="bsod-progress">
      <span class="bsod-progress-value" data-bsod-progress>0</span>% complete
    </div>
    <div class="bsod-qr-section">
      <div class="bsod-qr"></div>
      <div class="bsod-qr-info">
        <p>For more information about this issue and possible fixes, visit https://www.windows.com/stopcode</p>
        <p class="bsod-technical">If you call a support person, give them this info:</p>
        <p class="bsod-stop-code">Stop code: ${ca(e)}</p>
        <p class="bsod-description">${ca(t)}</p>
      </div>
    </div>
  </div>
</div>`}(o.code,s),html:!0,clearBefore:!0,scrollBehavior:`top`}}},ic=[`Chaos`,`Discord`,`Confusion`,`Bureaucracy`,`The Aftermath`],ac=[`Sweetmorn`,`Boomtime`,`Pungenday`,`Prickle-Prickle`,`Setting Orange`],oc=[`Mungday`,`Mojoday`,`Syadday`,`Zaraday`,`Malbowday`],sc=73,cc=1166;function lc(e){return e%4==0&&e%100!=0||e%400==0}function uc(e,t,n){let r=[31,28,31,30,31,30,31,31,30,31,30,31];lc(e)&&(r[1]=29);let i=n;for(let e=0;e<t-1;e++)i+=r[e];return i}function dc(e){let t=e.getFullYear(),n=e.getMonth()+1,r=e.getDate(),i=t+cc,a=uc(t,n,r);if(lc(t)&&n===2&&r===29)return{weekday:``,season:``,dayOfSeason:0,yold:i,isStTibsDay:!0};let o=a;lc(t)&&a>60&&(o=a-1);let s=Math.floor((o-1)/sc),c=ic[s],l=(o-1)%sc+1;return{weekday:ac[(o-1)%5],season:c,dayOfSeason:l,yold:i,isStTibsDay:!1,apostleDay:l===5?oc[s]:void 0}}function fc(e){if(/^\d{4}-\d{2}-\d{2}$/.test(e)){let t=new Date(e);if(!isNaN(t.getTime()))return t}if(/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(e)){let t=new Date(e);if(!isNaN(t.getTime()))return t}return null}function pc(e,t,n){if(e<1||e>31||t<1||t>12||n<1)return null;let r=new Date(n,t-1,e);return isNaN(r.getTime())?null:r}var mc={name:`ddate`,description:`Display date in Discordian calendar`,execute:(e,t)=>{var n;let r=new D(e),i;if(r.hasFlag(`help`))return{output:`Usage: ddate [DATE]

Display the current date (or specified date) in Discordian calendar format.

The Discordian calendar has 5 seasons of 73 days each:
  Chaos, Discord, Confusion, Bureaucracy, The Aftermath

Special days:
  - St. Tib's Day: February 29 in leap years (outside normal calendar)
  - Apostle Days: Day 5 of each season

Examples:
  ddate                    Show current date
  ddate "2025-01-01"       Show specific date (YYYY-MM-DD format)
  ddate "1/1/2025"         Show specific date (MM/DD/YYYY format)
  ddate 12 21 2025         Show specific date (month day year)

Options:
  --help                   Display this help message`};if(r.positionalCount===0)i=new Date;else if(r.positionalCount===1){let e=r.getPositional(0),t=fc(e);if(!t)return{output:`ddate: invalid date '${e}'`,error:!0};i=t}else if(r.positionalCount===3){let e=parseInt(r.getPositional(0),10),t=parseInt(r.getPositional(1),10),n=parseInt(r.getPositional(2),10);if(isNaN(t)||isNaN(e)||isNaN(n))return{output:`ddate: invalid numeric date arguments`,error:!0};let a=pc(t,e,n);if(!a)return{output:`ddate: invalid date ${e}/${t}/${n}`,error:!0};i=a}else return{output:`ddate: invalid arguments
Try 'ddate --help' for more information.`,error:!0};return{output:(n=dc(i)).isStTibsDay?`St. Tib's Day, ${n.yold} YOLD`:n.apostleDay?`${n.weekday}, ${n.apostleDay}, day ${n.dayOfSeason} of ${n.season}, ${n.yold} YOLD`:`${n.weekday}, ${n.season} ${n.dayOfSeason}, ${n.yold} YOLD`}}},hc={FULL_WIDTH:0,FITTING:1,SMUSHING:2,CONTROLLED_SMUSHING:3},gc=class{constructor(){this.comment=``,this.numChars=0,this.options={}}},_c=`1Row.3-D.3D Diagonal.3D-ASCII.3x5.4Max.5 Line Oblique.AMC 3 Line.AMC 3 Liv1.AMC AAA01.AMC Neko.AMC Razor.AMC Razor2.AMC Slash.AMC Slider.AMC Thin.AMC Tubes.AMC Untitled.ANSI Compact.ANSI Regular.ANSI Shadow.ASCII 12.ASCII 9.ASCII New Roman.Acrobatic.Alligator.Alligator2.Alpha.Alphabet.Arrows.Avatar.B1FF.Babyface Lame.Babyface Leet.Banner.Banner3-D.Banner3.Banner4.Barbwire.Basic.Bear.Bell.Benjamin.Big ASCII 12.Big ASCII 9.Big Chief.Big Money-ne.Big Money-nw.Big Money-se.Big Money-sw.Big Mono 12.Big Mono 9.Big.Bigfig.Binary.Block.Blocks.Bloody.BlurVision ASCII.Bolger.Braced.Bright.Broadway KB.Broadway.Bubble.Bulbhead.Caligraphy.Caligraphy2.Calvin S.Cards.Catwalk.Chiseled.Chunky.Circle.Classy.Coder Mini.Coinstak.Cola.Colossal.Computer.Contessa.Contrast.Cosmike.Cosmike2.Crawford.Crawford2.Crazy.Cricket.Cursive.Cyberlarge.Cybermedium.Cybersmall.Cygnet.DANC4.DOS Rebel.DWhistled.Dancing Font.Decimal.Def Leppard.Delta Corps Priest 1.DiamFont.Diamond.Diet Cola.Digital.Doh.Doom.Dot Matrix.Double Shorts.Double.Dr Pepper.Efti Chess.Efti Font.Efti Italic.Efti Piti.Efti Robot.Efti Wall.Efti Water.Electronic.Elite.Emboss 2.Emboss.Epic.Fender.Filter.Fire Font-k.Fire Font-s.Flipped.Flower Power.Font Font.Four Tops.Fraktur.Fun Face.Fun Faces.Future Smooth.Future Thin.Future.Fuzzy.Georgi16.Georgia11.Ghost.Ghoulish.Glenyn.Goofy.Gothic.Graceful.Gradient.Graffiti.Greek.Heart Left.Heart Right.Henry 3D.Hex.Hieroglyphs.Hollywood.Horizontal Left.Horizontal Right.ICL-1900.Impossible.Invita.Isometric1.Isometric2.Isometric3.Isometric4.Italic.Ivrit.JS Block Letters.JS Bracket Letters.JS Capital Curves.JS Cursive.JS Stick Letters.Jacky.Jazmine.Jerusalem.Katakana.Kban.Keyboard.Knob.Konto Slant.Konto.LCD.Larry 3D 2.Larry 3D.Lean.Letter.Letters.Lil Devil.Line Blocks.Linguaholic Mini Block.Linguaholic Neon.Linguaholic Rounded.Linguaholic Shadow 3D.Linux.Lockergnome.Madrid.Marquee.Maxfour.Merlin1.Merlin2.Mike.Mini.Mirror.Mnemonic.Modular.Mono 12.Mono 9.Morse.Morse2.Moscow.Mshebrew210.Muzzle.NScript.NT Greek.NV Script.Nancyj-Fancy.Nancyj-Improved.Nancyj-Underlined.Nancyj.Nipples.O8.OS2.Octal.Ogre.Old Banner.Pagga.Patorjk's Cheese.Patorjk-HeX.Pawp.Peaks Slant.Peaks.Pebbles.Pepper.Poison.Puffy.Puzzle.Pyramid.Rammstein.Rebel.Rectangles.Red Phoenix.Relief.Relief2.Reverse.Roman.Rot13.Rotated.Rounded.Rowan Cap.Rozzo.RubiFont.Runic.Runyc.S Blood.SL Script.Santa Clara.Script.Serifcap.Shaded Blocky.Shadow.Shimrod.Short.Slant Relief.Slant.Slide.Small ASCII 12.Small ASCII 9.Small Block.Small Braille.Small Caps.Small Isometric1.Small Keyboard.Small Mono 12.Small Mono 9.Small Poison.Small Script.Small Shadow.Small Slant.Small Tengwar.Small.Soft.Speed.Spliff.Stacey.Stampate.Stampatello.Standard.Star Strips.Star Wars.Stellar.Stforek.Stick Letters.Stop.Straight.Stronger Than All.Sub-Zero.Swamp Land.Swan.Sweet.THIS.Tanja.Tengwar.Term.Terrace.Test1.The Edge.Thick.Thin.Thorned.Three Point.Ticks Slant.Ticks.Tiles.Tinker-Toy.Tmplr.Tombstone.Train.Trek.Tsalagi.Tubular.Twisted.Two Point.USA Flag.Univers.Upside Down Text.Varsity.Wavescape.Wavy.Weird.Wet Letter.Whimsy.WideTerm.Wow.miniwi`.split(`.`),el={"ANSI-Compact":`ANSI Compact`},tl=e=>el[e]?el[e]:e,nl=(()=>{let{FULL_WIDTH:e=0,FITTING:t,SMUSHING:n,CONTROLLED_SMUSHING:r}=hc,i={},a={font:`Standard`,fontPath:`./fonts`,fetchFontIfMissing:!0};function o(e,t,n){var r=e.trim().slice(-1);let i=(/[.*+?^${}()|[\]\\]/.test(r)?`\\`+r:r)||`@`,a=t===n-1?RegExp(i+i+`?\\s*$`):RegExp(i+`\\s*$`);return e.replace(a,``)}function s(i=-1,a=null){let o={},s,c=[[16384,`vLayout`,n],[8192,`vLayout`,t],[4096,`vRule5`,!0],[2048,`vRule4`,!0],[1024,`vRule3`,!0],[512,`vRule2`,!0],[256,`vRule1`,!0],[128,`hLayout`,n],[64,`hLayout`,t],[32,`hRule6`,!0],[16,`hRule5`,!0],[8,`hRule4`,!0],[4,`hRule3`,!0],[2,`hRule2`,!0],[1,`hRule1`,!0]];s=a===null?i:a;for(let[e,t,n]of c)s>=e?(s-=e,o[t]===void 0&&(o[t]=n)):t!==`vLayout`&&t!==`hLayout`&&(o[t]=!1);return o.hLayout===void 0?o.hLayout=i===0?t:i===-1?e:o.hRule1||o.hRule2||o.hRule3||o.hRule4||o.hRule5||o.hRule6?r:n:o.hLayout===n&&(o.hRule1||o.hRule2||o.hRule3||o.hRule4||o.hRule5||o.hRule6)&&(o.hLayout=r),o.vLayout===void 0?o.vLayout=o.vRule1||o.vRule2||o.vRule3||o.vRule4||o.vRule5?r:e:o.vLayout===n&&(o.vRule1||o.vRule2||o.vRule3||o.vRule4||o.vRule5)&&(o.vLayout=r),o}function c(e,t,n=``){return e===t&&e!==n&&e}function l(e,t){let n=`|/\\[]{}()<>`;if(e===`_`){if(n.indexOf(t)!==-1)return t}else if(t===`_`&&n.indexOf(e)!==-1)return e;return!1}function u(e,t){let n=`| /\\ [] {} () <>`,r=n.indexOf(e),i=n.indexOf(t);if(r!==-1&&i!==-1&&r!==i&&Math.abs(r-i)!==1){let e=Math.max(r,i),t=e+1;return n.substring(e,t)}return!1}function d(e,t){let n=`[] {} ()`,r=n.indexOf(e),i=n.indexOf(t);return r!==-1&&i!==-1&&Math.abs(r-i)<=1&&`|`}function f(e,t){return{"/\\":`|`,"\\/":`Y`,"><":`X`}[e+t]||!1}function p(e,t,n=``){return e===n&&t===n&&n}function m(e,t){return e===t&&e}function h(e,t){return l(e,t)}function g(e,t){return u(e,t)}function _(e,t){return e===`-`&&t===`_`||e===`_`&&t===`-`?`=`:!1}function v(e,t){return e===`|`&&t===`|`&&`|`}function y(e,t,n){return t===` `||t===``||t===n&&e!==` `?e:t}function b(r,i,a){if(a.fittingRules&&a.fittingRules.vLayout===e)return`invalid`;let o,s=Math.min(r.length,i.length),c,l,u=!1,d;if(s===0)return`invalid`;for(o=0;o<s;o++)if(c=r.substring(o,o+1),l=i.substring(o,o+1),c!==` `&&l!==` `){if(a.fittingRules&&a.fittingRules.vLayout===t)return`invalid`;if(a.fittingRules&&a.fittingRules.vLayout===n)return`end`;if(v(c,l)){u||=!1;continue}if(d=!1,d=a.fittingRules&&a.fittingRules.vRule1?m(c,l):d,d=!d&&a.fittingRules&&a.fittingRules.vRule2?h(c,l):d,d=!d&&a.fittingRules&&a.fittingRules.vRule3?g(c,l):d,d=!d&&a.fittingRules&&a.fittingRules.vRule4?_(c,l):d,u=!0,!d)return`invalid`}return u?`end`:`valid`}function x(e,t,n){let r=e.length,i=e.length,a,o,s,c=1,l,u,d;for(;c<=r;){for(a=e.slice(Math.max(0,i-c),i),o=t.slice(0,Math.min(r,c)),s=o.length,d=``,l=0;l<s;l++)if((u=b(a[l],o[l],n))===`end`)d=u;else if(u===`invalid`){d=u;break}else d===``&&(d=`valid`);if(d===`invalid`){c--;break}if(d===`end`)break;d===`valid`&&c++}return Math.min(r,c)}function S(e,r,i){let a,o=Math.min(e.length,r.length),s,c,l=``,u,d=i.fittingRules||{};for(a=0;a<o;a++)s=e.substring(a,a+1),c=r.substring(a,a+1),s!==` `&&c!==` `?d.vLayout===t||d.vLayout===n?l+=y(s,c):(u=!1,u=d.vRule5?v(s,c):u,u=!u&&d.vRule1?m(s,c):u,u=!u&&d.vRule2?h(s,c):u,u=!u&&d.vRule3?g(s,c):u,u=!u&&d.vRule4?_(s,c):u,l+=u):l+=y(s,c);return l}function ee(e,t,n,r){let i=e.length,a=t.length,o=e.slice(0,Math.max(0,i-n)),s=e.slice(Math.max(0,i-n),i),c=t.slice(0,Math.min(n,a)),l,u,d,f=[],p;for(u=s.length,l=0;l<u;l++)d=l>=a?s[l]:S(s[l],c[l],r),f.push(d);return p=t.slice(Math.min(n,a),a),[...o,...f,...p]}function C(e,t){let n=` `.repeat(t);return e.map(e=>e+n)}function w(e,t,n){let r=e[0].length,i=t[0].length,a;return r>i?t=C(t,r-i):i>r&&(e=C(e,i-r)),a=x(e,t,n),ee(e,t,a,n)}function te(r,i,a){let o=a.fittingRules||{};if(o.hLayout===e)return 0;let s,m=r.length,h=i.length,g=m,_=1,v=!1,y,b,x,S;if(m===0)return 0;e:for(;_<=g;){let e=m-_;for(y=r.substring(e,e+_),b=i.substring(0,Math.min(_,h)),s=0;s<Math.min(_,h);s++)if(x=y.substring(s,s+1),S=b.substring(s,s+1),x!==` `&&S!==` `){if(o.hLayout===t){--_;break e}if(o.hLayout===n){(x===a.hardBlank||S===a.hardBlank)&&--_;break e}if(v=!0,!(o.hRule1&&c(x,S,a.hardBlank)||o.hRule2&&l(x,S)||o.hRule3&&u(x,S)||o.hRule4&&d(x,S)||o.hRule5&&f(x,S)||o.hRule6&&p(x,S,a.hardBlank))){--_;break e}}if(v)break;_++}return Math.min(g,_)}function ne(e,r,i,a){let o,s,m=[],h,g,_,v,b,x,S,ee,C=a.fittingRules||{};if(typeof a.height!=`number`)throw Error(`height is not defined.`);for(o=0;o<a.height;o++){S=e[o],ee=r[o],b=S.length,x=ee.length,h=b-i,g=S.slice(0,Math.max(0,h)),_=``;let w=Math.max(0,b-i),te=S.substring(w,w+i),ne=ee.substring(0,Math.min(i,x));for(s=0;s<i;s++){let e=s<b?te.substring(s,s+1):` `,r=s<x?ne.substring(s,s+1):` `;if(e!==` `&&r!==` `){if(C.hLayout===t||C.hLayout===n)_+=y(e,r,a.hardBlank);else{let t=C.hRule1&&c(e,r,a.hardBlank)||C.hRule2&&l(e,r)||C.hRule3&&u(e,r)||C.hRule4&&d(e,r)||C.hRule5&&f(e,r)||C.hRule6&&p(e,r,a.hardBlank)||y(e,r,a.hardBlank);_+=t}}else _+=y(e,r,a.hardBlank)}v=i>=x?``:ee.substring(i,i+Math.max(0,x-i)),m[o]=g+_+v}return m}function re(e){return Array(e).fill(``)}let T=function(e){return Math.max(...e.map(e=>e.length))};function E(e,t,n){return e.reduce(function(e,t){return ne(e,t.fig,t.overlap||0,n)},re(t))}function ie(e,t,n){for(let r=e.length-1;r>0;r--){let i=E(e.slice(0,r),t,n);if(T(i)<=n.width)return{outputFigText:i,chars:e.slice(r)}}return e.length>0?{outputFigText:E([e[0]],t,n),chars:e.slice(1)}:{outputFigText:re(t),chars:e}}function ae(t,n,r){let i,a,o=0,s,c,l,u=r.height,d=[],f,p={chars:[],overlap:o},m=[],h,g,_,v,y;if(typeof u!=`number`)throw Error(`height is not defined.`);c=re(u);let b=r.fittingRules||{},x=[...t];for(r.printDirection===1&&x.reverse(),l=x.length,i=0;i<l;i++)if(h=x[i],g=h.match(/\s/),a=n[h.codePointAt(0)]??n[0],v=null,a){if(b.hLayout!==e){for(o=1e4,s=0;s<u;s++)o=Math.min(o,te(c[s],a[s],r));o=o===1e4?0:o}if(r.width>0&&(r.whitespaceBreak?(_=E(p.chars.concat([{fig:a,overlap:o}]),u,r),v=E(m.concat([{fig:_,overlap:p.overlap}]),u,r),f=T(v)):(v=ne(c,a,o,r),f=T(v)),f>=r.width&&i>0&&(r.whitespaceBreak?(c=E(m.slice(0,-1),u,r),m.length>1&&(d.push(c),c=re(u)),m=[]):(d.push(c),c=re(u)))),r.width>0&&r.whitespaceBreak&&(g&&i!==l-1||p.chars.push({fig:a,overlap:o}),g||i===l-1)){for(y=null;v=E(p.chars,u,r),(f=T(v))>=r.width;)y=ie(p.chars,u,r),p={chars:y.chars},d.push(y.outputFigText);f>0&&(y?m.push({fig:v,overlap:1}):m.push({fig:v,overlap:p.overlap})),g&&(m.push({fig:a,overlap:o}),c=re(u)),i===l-1&&(c=E(m,u,r)),p={chars:[],overlap:o};continue}c=ne(c,a,o,r)}return T(c)>0&&d.push(c),r.showHardBlanks||d.forEach(function(e){for(l=e.length,s=0;s<l;s++)e[s]=e[s].replace(RegExp(`\\`+r.hardBlank,`g`),` `)}),t===``&&d.length===0&&d.push(Array(u).fill(``)),d}let oe=function(i,a){let o,s=a.fittingRules||{};if(i==="default")o={hLayout:s.hLayout,hRule1:s.hRule1,hRule2:s.hRule2,hRule3:s.hRule3,hRule4:s.hRule4,hRule5:s.hRule5,hRule6:s.hRule6};else if(i===`full`)o={hLayout:e,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(i===`fitted`)o={hLayout:t,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(i===`controlled smushing`)o={hLayout:r,hRule1:!0,hRule2:!0,hRule3:!0,hRule4:!0,hRule5:!0,hRule6:!0};else if(i===`universal smushing`)o={hLayout:n,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else return;return o},se=function(i,a){let o={},s=a.fittingRules||{};if(i==="default")o={vLayout:s.vLayout,vRule1:s.vRule1,vRule2:s.vRule2,vRule3:s.vRule3,vRule4:s.vRule4,vRule5:s.vRule5};else if(i===`full`)o={vLayout:e,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(i===`fitted`)o={vLayout:t,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(i===`controlled smushing`)o={vLayout:r,vRule1:!0,vRule2:!0,vRule3:!0,vRule4:!0,vRule5:!0};else if(i===`universal smushing`)o={vLayout:n,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else return;return o},ce=function(e,t,n){n=n.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let r=tl(e),a=n.split(`
`),o=[],s,c,l;for(c=a.length,s=0;s<c;s++)o=o.concat(ae(a[s],i[r],t));for(c=o.length,l=o[0],s=1;s<c;s++)l=w(l,o[s],t);return l?l.join(`
`):``};function D(e,t){let n;if(n=typeof structuredClone<`u`?structuredClone(e):JSON.parse(JSON.stringify(e)),n.showHardBlanks=t.showHardBlanks||!1,n.width=t.width||-1,n.whitespaceBreak=t.whitespaceBreak||!1,t.horizontalLayout){let r=oe(t.horizontalLayout,e);r&&Object.assign(n.fittingRules,r)}if(t.verticalLayout){let r=se(t.verticalLayout,e);r&&Object.assign(n.fittingRules,r)}return n.printDirection=t.printDirection!==null&&t.printDirection!==void 0?t.printDirection:e.printDirection,n}let O=async function(e,t,n){return O.text(e,t,n)};return O.text=async function(e,t,n){e+=``;let r,i;typeof t==`function`?(i=t,r={font:a.font}):typeof t==`string`?(r={font:t},i=n):t?(r=t,i=n):(r={font:a.font},i=n);let o=r.font||a.font;try{let t=await O.loadFont(o),n=t?ce(o,D(t,r),e):``;return i&&i(null,n),n}catch(e){let t=e instanceof Error?e:Error(String(e));if(i)return i(t),``;throw t}},O.textSync=function(e,t){e+=``,typeof t==`string`?t={font:t}:t||={};let n=t.font||a.font,r=D(O.loadFontSync(n),t);return ce(n,r,e)},O.metadata=async function(e,t){e+=``;try{let n=await O.loadFont(e);if(!n)throw Error(`Error loading font.`);let r=tl(e),a=i[r]||{},o=[n,a.comment||``];return t&&t(null,n,a.comment),o}catch(e){let n=e instanceof Error?e:Error(String(e));if(t)return t(n),null;throw n}},O.defaults=function(e){return e&&typeof e==`object`&&Object.assign(a,e),typeof structuredClone<`u`?structuredClone(a):JSON.parse(JSON.stringify(a))},O.parseFont=function(e,t,n=!0){if(i[e]&&!n)return i[e].options;t=t.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let r=new gc,a=t.split(`
`),c=a.shift();if(!c)throw Error(`Invalid font file: missing header`);let l=c.split(` `),u={hardBlank:l[0].substring(5,6),height:parseInt(l[1],10),baseline:parseInt(l[2],10),maxLength:parseInt(l[3],10),oldLayout:parseInt(l[4],10),numCommentLines:parseInt(l[5],10),printDirection:l[6]?parseInt(l[6],10):0,fullLayout:l[7]?parseInt(l[7],10):null,codeTagCount:l[8]?parseInt(l[8],10):null};if((u.hardBlank||``).length!==1||[u.height,u.baseline,u.maxLength,u.oldLayout,u.numCommentLines].some(e=>e==null||isNaN(e))||u.height==null||u.numCommentLines==null||u.height<1||u.baseline<0||u.maxLength<0||u.numCommentLines<0)throw Error(`FIGlet header contains invalid values.`);u.fittingRules=s(u.oldLayout,u.fullLayout),r.options=u;let d=[];for(let e=32;e<=126;e++)d.push(e);if(d.push(196,214,220,228,246,252,223),a.length<u.numCommentLines+u.height*d.length)throw Error(`FIGlet file is missing data. Line length: ${a.length}. Comment lines: ${u.numCommentLines}. Height: ${u.height}. Num chars: ${d.length}.`);for(r.comment=a.splice(0,u.numCommentLines).join(`
`),r.numChars=0;a.length>0&&r.numChars<d.length;){let e=d[r.numChars];r[e]=a.splice(0,u.height);for(let t=0;t<u.height;t++)r[e][t]===void 0?r[e][t]=``:r[e][t]=o(r[e][t],t,u.height);r.numChars++}for(;a.length>0;){let e=a.shift();if(!e||e.trim()===``)break;let t=e.split(` `)[0],n;if(/^-?0[xX][0-9a-fA-F]+$/.test(t))n=parseInt(t,16);else if(/^-?0[0-7]+$/.test(t))n=parseInt(t,8);else if(/^-?[0-9]+$/.test(t))n=parseInt(t,10);else throw Error(`Error parsing data. Invalid data: ${t}`);if(n===-1||n<-0x80000000||n>0x7fffffff)throw Error(`Error parsing data. ${n===-1?`The char code -1 is not permitted.`:`The char code cannot be ${n<-0x80000000?`less than -2147483648`:`greater than 2147483647`}.`}`);r[n]=a.splice(0,u.height);for(let e=0;e<u.height;e++)r[n][e]===void 0?r[n][e]=``:r[n][e]=o(r[n][e],e,u.height);r.numChars++}return i[e]=r,u},O.loadedFonts=()=>Object.keys(i),O.clearLoadedFonts=()=>{Object.keys(i).forEach(e=>{delete i[e]})},O.loadFont=async function(e,t){let n=tl(e);if(i[n]){let e=i[n].options;return t&&t(null,e),Promise.resolve(e)}try{if(!a.fetchFontIfMissing)throw Error(`Font is not loaded: ${n}`);let e=await fetch(`${a.fontPath}/${n}.flf`);if(!e.ok)throw Error(`Network response was not ok: ${e.status}`);let r=await e.text(),i=O.parseFont(n,r);return t&&t(null,i),i}catch(e){let n=e instanceof Error?e:Error(String(e));if(t)return t(n),null;throw n}},O.loadFontSync=function(e){let t=tl(e);if(i[t])return i[t].options;throw Error(`Synchronous font loading is not implemented for the browser, it will only work for fonts already loaded.`)},O.preloadFonts=async function(e,t){try{for(let t of e){let e=tl(t),n=await fetch(`${a.fontPath}/${e}.flf`);if(!n.ok)throw Error(`Failed to preload fonts. Error fetching font: ${e}, status code: ${n.statusText}`);let r=await n.text();O.parseFont(e,r)}t&&t()}catch(e){let n=e instanceof Error?e:Error(String(e));if(t){t(n);return}throw e}},O.fonts=function(e){return new Promise(function(t,n){t(_c),e&&e(null,_c)})},O.fontsSync=function(){return _c},O.figFonts=i,O})();nl.parseFont(`Standard`,`flf2a$ 6 5 16 15 15 0 24463 239
Standard by Glenn Chappell & Ian Chai 3/93 -- based on Frank's .sig
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Modified for figlet 2.2 by John Cowan <cowan@ccil.org>
  to add Latin-{2,3,4,5} support (Unicode U+0100-017F).
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Font modified May 20, 2012 by patorjk to add the 0xCA0 character

Updated 2026.11.19 by Kkkermit. Added characters: ‘ ’ “ ” – — … • €
 $@
 $@
 $@
 $@
 $@
 $@@
  _ @
 | |@
 | |@
 |_|@
 (_)@
    @@
  _ _ @
 ( | )@
  V V @
   $  @
   $  @
      @@
    _  _   @
  _| || |_ @
 |_  ..  _|@
 |_      _|@
   |_||_|  @
           @@
   _  @
  | | @
 / __)@
 \\__ \\@
 (   /@
  |_| @@
  _  __@
 (_)/ /@
   / / @
  / /_ @
 /_/(_)@
       @@
   ___   @
  ( _ )  @
  / _ \\/\\@
 | (_>  <@
  \\___/\\/@
         @@
  _ @
 ( )@
 |/ @
  $ @
  $ @
    @@
   __@
  / /@
 | | @
 | | @
 | | @
  \\_\\@@
 __  @
 \\ \\ @
  | |@
  | |@
  | |@
 /_/ @@
       @
 __/\\__@
 \\    /@
 /_  _\\@
   \\/  @
       @@
        @
    _   @
  _| |_ @
 |_   _|@
   |_|  @
        @@
    @
    @
    @
  _ @
 ( )@
 |/ @@
        @
        @
  _____ @
 |_____|@
    $   @
        @@
    @
    @
    @
  _ @
 (_)@
    @@
     __@
    / /@
   / / @
  / /  @
 /_/   @
       @@
   ___  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
  _ @
 / |@
 | |@
 | |@
 |_|@
    @@
  ____  @
 |___ \\ @
   __) |@
  / __/ @
 |_____|@
        @@
  _____ @
 |___ / @
   |_ \\ @
  ___) |@
 |____/ @
        @@
  _  _   @
 | || |  @
 | || |_ @
 |__   _|@
    |_|  @
         @@
  ____  @
 | ___| @
 |___ \\ @
  ___) |@
 |____/ @
        @@
   __   @
  / /_  @
 | '_ \\ @
 | (_) |@
  \\___/ @
        @@
  _____ @
 |___  |@
    / / @
   / /  @
  /_/   @
        @@
   ___  @
  ( _ ) @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
   ___  @
  / _ \\ @
 | (_) |@
  \\__, |@
    /_/ @
        @@
    @
  _ @
 (_)@
  _ @
 (_)@
    @@
    @
  _ @
 (_)@
  _ @
 ( )@
 |/ @@
   __@
  / /@
 / / @
 \\ \\ @
  \\_\\@
     @@
        @
  _____ @
 |_____|@
 |_____|@
    $   @
        @@
 __  @
 \\ \\ @
  \\ \\@
  / /@
 /_/ @
     @@
  ___ @
 |__ \\@
   / /@
  |_| @
  (_) @
      @@
    ____  @
   / __ \\ @
  / / _\` |@
 | | (_| |@
  \\ \\__,_|@
   \\____/ @@
     _    @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @@
  ____  @
 | __ ) @
 |  _ \\ @
 | |_) |@
 |____/ @
        @@
   ____ @
  / ___|@
 | |    @
 | |___ @
  \\____|@
        @@
  ____  @
 |  _ \\ @
 | | | |@
 | |_| |@
 |____/ @
        @@
  _____ @
 | ____|@
 |  _|  @
 | |___ @
 |_____|@
        @@
  _____ @
 |  ___|@
 | |_   @
 |  _|  @
 |_|    @
        @@
   ____ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
  _   _ @
 | | | |@
 | |_| |@
 |  _  |@
 |_| |_|@
        @@
  ___ @
 |_ _|@
  | | @
  | | @
 |___|@
      @@
      _ @
     | |@
  _  | |@
 | |_| |@
  \\___/ @
        @@
  _  __@
 | |/ /@
 | ' / @
 | . \\ @
 |_|\\_\\@
       @@
  _     @
 | |    @
 | |    @
 | |___ @
 |_____|@
        @@
  __  __ @
 |  \\/  |@
 | |\\/| |@
 | |  | |@
 |_|  |_|@
         @@
  _   _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @@
   ___  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
  ____  @
 |  _ \\ @
 | |_) |@
 |  __/ @
 |_|    @
        @@
   ___  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\__\\_\\@
        @@
  ____  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
        @@
  ____  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
  _____ @
 |_   _|@
   | |  @
   | |  @
   |_|  @
        @@
  _   _ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @@
 __     __@
 \\ \\   / /@
  \\ \\ / / @
   \\ V /  @
    \\_/   @
          @@
 __        __@
 \\ \\      / /@
  \\ \\ /\\ / / @
   \\ V  V /  @
    \\_/\\_/   @
             @@
 __  __@
 \\ \\/ /@
  \\  / @
  /  \\ @
 /_/\\_\\@
       @@
 __   __@
 \\ \\ / /@
  \\ V / @
   | |  @
   |_|  @
        @@
  _____@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
  __ @
 | _|@
 | | @
 | | @
 | | @
 |__|@@
 __    @
 \\ \\   @
  \\ \\  @
   \\ \\ @
    \\_\\@
       @@
  __ @
 |_ |@
  | |@
  | |@
  | |@
 |__|@@
  /\\ @
 |/\\|@
   $ @
   $ @
   $ @
     @@
        @
        @
        @
        @
  _____ @
 |_____|@@
  _ @
 ( )@
  \\|@
  $ @
  $ @
    @@
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
  _     @
 | |__  @
 | '_ \\ @
 | |_) |@
 |_.__/ @
        @@
       @
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
      _ @
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
       @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
       @@
   __ @
  / _|@
 | |_ @
 |  _|@
 |_|  @
      @@
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
  _     @
 | |__  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
  _ @
 (_)@
 | |@
 | |@
 |_|@
    @@
    _ @
   (_)@
   | |@
   | |@
  _/ |@
 |__/ @@
  _    @
 | | __@
 | |/ /@
 |   < @
 |_|\\_\\@
       @@
  _ @
 | |@
 | |@
 | |@
 |_|@
    @@
            @
  _ __ ___  @
 | '_ \` _ \\ @
 | | | | | |@
 |_| |_| |_|@
            @@
        @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
        @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
        @
  _ __  @
 | '_ \\ @
 | |_) |@
 | .__/ @
 |_|    @@
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
     |_|@@
       @
  _ __ @
 | '__|@
 | |   @
 |_|   @
       @@
      @
  ___ @
 / __|@
 \\__ \\@
 |___/@
      @@
  _   @
 | |_ @
 | __|@
 | |_ @
  \\__|@
      @@
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
        @
 __   __@
 \\ \\ / /@
  \\ V / @
   \\_/  @
        @@
           @
 __      __@
 \\ \\ /\\ / /@
  \\ V  V / @
   \\_/\\_/  @
           @@
       @
 __  __@
 \\ \\/ /@
  >  < @
 /_/\\_\\@
       @@
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
      @
  ____@
 |_  /@
  / / @
 /___|@
      @@
    __@
   / /@
  | | @
 < <  @
  | | @
   \\_\\@@
  _ @
 | |@
 | |@
 | |@
 | |@
 |_|@@
 __   @
 \\ \\  @
  | | @
   > >@
  | | @
 /_/  @@
  /\\/|@
 |/\\/ @
   $  @
   $  @
   $  @
      @@
  _   _ @
 (_)_(_)@
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
  _   _ @
 (_)_(_)@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\___/ @
        @@
  _   _ @
 (_)_(_)@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
  _   _ @
 (_)_(_)@
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
   ___ @
  / _ \\@
 | |/ /@
 | |\\ \\@
 | ||_/@
 |_|   @@
160  NO-BREAK SPACE
 $@
 $@
 $@
 $@
 $@
 $@@
161  INVERTED EXCLAMATION MARK
  _ @
 (_)@
 | |@
 | |@
 |_|@
    @@
162  CENT SIGN
    _  @
   | | @
  / __)@
 | (__ @
  \\   )@
   |_| @@
163  POUND SIGN
    ___  @
   / ,_\\ @
 _| |_   @
  | |___ @
 (_,____|@
         @@
164  CURRENCY SIGN
 /\\___/\\@
 \\  _  /@
 | (_) |@
 / ___ \\@
 \\/   \\/@
        @@
165  YEN SIGN
  __ __ @
  \\ V / @
 |__ __|@
 |__ __|@
   |_|  @
        @@
166  BROKEN BAR
  _ @
 | |@
 |_|@
  _ @
 | |@
 |_|@@
167  SECTION SIGN
    __ @
  _/ _)@
 / \\ \\ @
 \\ \\\\ \\@
  \\ \\_/@
 (__/  @@
168  DIAERESIS
  _   _ @
 (_) (_)@
  $   $ @
  $   $ @
  $   $ @
        @@
169  COPYRIGHT SIGN
    _____   @
   / ___ \\  @
  / / __| \\ @
 | | (__   |@
  \\ \\___| / @
   \\_____/  @@
170  FEMININE ORDINAL INDICATOR
  __ _ @
 / _\` |@
 \\__,_|@
 |____|@
    $  @
       @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   ____@
  / / /@
 / / / @
 \\ \\ \\ @
  \\_\\_\\@
       @@
172  NOT SIGN
        @
  _____ @
 |___  |@
     |_|@
    $   @
        @@
173  SOFT HYPHEN
       @
       @
  ____ @
 |____|@
    $  @
       @@
174  REGISTERED SIGN
    _____   @
   / ___ \\  @
  / | _ \\ \\ @
 |  |   /  |@
  \\ |_|_\\ / @
   \\_____/  @@
175  MACRON
  _____ @
 |_____|@
    $   @
    $   @
    $   @
        @@
176  DEGREE SIGN
   __  @
  /  \\ @
 | () |@
  \\__/ @
    $  @
       @@
177  PLUS-MINUS SIGN
    _   @
  _| |_ @
 |_   _|@
  _|_|_ @
 |_____|@
        @@
178  SUPERSCRIPT TWO
  ___ @
 |_  )@
  / / @
 /___|@
   $  @
      @@
179  SUPERSCRIPT THREE
  ____@
 |__ /@
  |_ \\@
 |___/@
   $  @
      @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
  $ @
  $ @
    @@
181  MICRO SIGN
        @
  _   _ @
 | | | |@
 | |_| |@
 | ._,_|@
 |_|    @@
182  PILCROW SIGN
   _____ @
  /     |@
 | (| | |@
  \\__ | |@
    |_|_|@
         @@
183  MIDDLE DOT
    @
  _ @
 (_)@
  $ @
  $ @
    @@
184  CEDILLA
    @
    @
    @
    @
  _ @
 )_)@@
185  SUPERSCRIPT ONE
  _ @
 / |@
 | |@
 |_|@
  $ @
    @@
186  MASCULINE ORDINAL INDICATOR
  ___ @
 / _ \\@
 \\___/@
 |___|@
   $  @
      @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 ____  @
 \\ \\ \\ @
  \\ \\ \\@
  / / /@
 /_/_/ @
       @@
188  VULGAR FRACTION ONE QUARTER
  _   __    @
 / | / / _  @
 | |/ / | | @
 |_/ /|_  _|@
  /_/   |_| @
            @@
189  VULGAR FRACTION ONE HALF
  _   __   @
 / | / /__ @
 | |/ /_  )@
 |_/ / / / @
  /_/ /___|@
           @@
190  VULGAR FRACTION THREE QUARTERS
  ____  __    @
 |__ / / / _  @
  |_ \\/ / | | @
 |___/ /|_  _|@
    /_/   |_| @
              @@
191  INVERTED QUESTION MARK
   _  @
  (_) @
  | | @
 / /_ @
 \\___|@
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
   __   @
   \\_\\  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
193  LATIN CAPITAL LETTER A WITH ACUTE
    __  @
   /_/  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
195  LATIN CAPITAL LETTER A WITH TILDE
   /\\/| @
  |/\\/  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  _   _ @
 (_)_(_)@
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
    _   @
   (o)  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
198  LATIN CAPITAL LETTER AE
     ______ @
    /  ____|@
   / _  _|  @
  / __ |___ @
 /_/ |_____|@
            @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ____ @
  / ___|@
 | |    @
 | |___ @
  \\____|@
    )_) @@
200  LATIN CAPITAL LETTER E WITH GRAVE
   __   @
  _\\_\\_ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
201  LATIN CAPITAL LETTER E WITH ACUTE
    __  @
  _/_/_ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
 | ____|@
 |  _|_ @
 |_____|@
        @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
 | ____|@
 |  _|_ @
 |_____|@
        @@
204  LATIN CAPITAL LETTER I WITH GRAVE
  __  @
  \\_\\ @
 |_ _|@
  | | @
 |___|@
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   __ @
  /_/ @
 |_ _|@
  | | @
 |___|@
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 |_ _|@
  | | @
 |___|@
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  |_ _| @
   | |  @
  |___| @
        @@
208  LATIN CAPITAL LETTER ETH
    ____  @
   |  _ \\ @
  _| |_| |@
 |__ __| |@
   |____/ @
          @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/|@
  |/\\/ @
 | \\| |@
 | .\` |@
 |_|\\_|@
       @@
210  LATIN CAPITAL LETTER O WITH GRAVE
   __   @
   \\_\\  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    __  @
   /_/  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/| @
  |/\\/  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
215  MULTIPLICATION SIGN
     @
     @
 /\\/\\@
 >  <@
 \\/\\/@
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   ____ @
  / _// @
 | |// |@
 | //| |@
  //__/ @
        @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | | | |@
 | |_| |@
  \\___/ @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\___/ @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
    __  @
 __/_/__@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
222  LATIN CAPITAL LETTER THORN
  _     @
 | |___ @
 |  __ \\@
 |  ___/@
 |_|    @
        @@
223  LATIN SMALL LETTER SHARP S
   ___ @
  / _ \\@
 | |/ /@
 | |\\ \\@
 | ||_/@
 |_|   @@
224  LATIN SMALL LETTER A WITH GRAVE
   __   @
   \\_\\_ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
225  LATIN SMALL LETTER A WITH ACUTE
    __  @
   /_/_ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
227  LATIN SMALL LETTER A WITH TILDE
   /\\/| @
  |/\\/_ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
228  LATIN SMALL LETTER A WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
229  LATIN SMALL LETTER A WITH RING ABOVE
    __  @
   (()) @
  / _ '|@
 | (_| |@
  \\__,_|@
        @@
230  LATIN SMALL LETTER AE
           @
   __ ____ @
  / _\`  _ \\@
 | (_|  __/@
  \\__,____|@
           @@
231  LATIN SMALL LETTER C WITH CEDILLA
       @
   ___ @
  / __|@
 | (__ @
  \\___|@
   )_) @@
232  LATIN SMALL LETTER E WITH GRAVE
   __  @
   \\_\\ @
  / _ \\@
 |  __/@
  \\___|@
       @@
233  LATIN SMALL LETTER E WITH ACUTE
    __ @
   /_/ @
  / _ \\@
 |  __/@
  \\___|@
       @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
   //\\ @
  |/_\\|@
  / _ \\@
 |  __/@
  \\___|@
       @@
235  LATIN SMALL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 |  __/ @
  \\___| @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 __ @
 \\_\\@
 | |@
 | |@
 |_|@
    @@
237  LATIN SMALL LETTER I WITH ACUTE
  __@
 /_/@
 | |@
 | |@
 |_|@
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
  | | @
  | | @
  |_| @
      @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
   | |  @
   | |  @
   |_|  @
        @@
240  LATIN SMALL LETTER ETH
   /\\/\\ @
   >  < @
  _\\/\\ |@
 / __\` |@
 \\____/ @
        @@
241  LATIN SMALL LETTER N WITH TILDE
   /\\/| @
  |/\\/  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
242  LATIN SMALL LETTER O WITH GRAVE
   __   @
   \\_\\  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
243  LATIN SMALL LETTER O WITH ACUTE
    __  @
   /_/  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
245  LATIN SMALL LETTER O WITH TILDE
   /\\/| @
  |/\\/  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
246  LATIN SMALL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
247  DIVISION SIGN
        @
    _   @
  _(_)_ @
 |_____|@
   (_)  @
        @@
248  LATIN SMALL LETTER O WITH STROKE
         @
   ____  @
  / _//\\ @
 | (//) |@
  \\//__/ @
         @@
249  LATIN SMALL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
250  LATIN SMALL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
253  LATIN SMALL LETTER Y WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
254  LATIN SMALL LETTER THORN
  _     @
 | |__  @
 | '_ \\ @
 | |_) |@
 | .__/ @
 |_|    @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
0x0100  LATIN CAPITAL LETTER A WITH MACRON
   ____ @
  /___/ @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
0x0101  LATIN SMALL LETTER A WITH MACRON
    ___ @
   /_ _/@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0102  LATIN CAPITAL LETTER A WITH BREVE
  _   _ @
  \\\\_// @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
0x0103  LATIN SMALL LETTER A WITH BREVE
   \\_/  @
   ___  @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0104  LATIN CAPITAL LETTER A WITH OGONEK
        @
    _   @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
     (_(@@
0x0105  LATIN SMALL LETTER A WITH OGONEK
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
     (_(@@
0x0106  LATIN CAPITAL LETTER C WITH ACUTE
     __ @
   _/_/ @
  / ___|@
 | |___ @
  \\____|@
        @@
0x0107  LATIN SMALL LETTER C WITH ACUTE
    __ @
   /__/@
  / __|@
 | (__ @
  \\___|@
       @@
0x0108  LATIN CAPITAL LETTER C WITH CIRCUMFLEX
     /\\ @
   _//\\\\@
  / ___|@
 | |___ @
  \\____|@
        @@
0x0109  LATIN SMALL LETTER C WITH CIRCUMFLEX
    /\\ @
   /_\\ @
  / __|@
 | (__ @
  \\___|@
       @@
0x010A  LATIN CAPITAL LETTER C WITH DOT ABOVE
    []  @
   ____ @
  / ___|@
 | |___ @
  \\____|@
        @@
0x010B  LATIN SMALL LETTER C WITH DOT ABOVE
   []  @
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
0x010C  LATIN CAPITAL LETTER C WITH CARON
   \\\\// @
   _\\/_ @
  / ___|@
 | |___ @
  \\____|@
        @@
0x010D  LATIN SMALL LETTER C WITH CARON
   \\\\//@
   _\\/ @
  / __|@
 | (__ @
  \\___|@
       @@
0x010E  LATIN CAPITAL LETTER D WITH CARON
   \\\\// @
  __\\/  @
 |  _ \\ @
 | |_| |@
 |____/ @
        @@
0x010F  LATIN SMALL LETTER D WITH CARON
  \\/  _ @
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0110  LATIN CAPITAL LETTER D WITH STROKE
   ____   @
  |_ __ \\ @
 /| |/ | |@
 /|_|/_| |@
  |_____/ @
          @@
0x0111  LATIN SMALL LETTER D WITH STROKE
    ---|@
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0112  LATIN CAPITAL LETTER E WITH MACRON
   ____ @
  /___/ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x0113  LATIN SMALL LETTER E WITH MACRON
    ____@
   /_ _/@
  / _ \\ @
 |  __/ @
  \\___| @
        @@
0x0114  LATIN CAPITAL LETTER E WITH BREVE
  _   _ @
  \\\\_// @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x0115  LATIN SMALL LETTER E WITH BREVE
  \\\\  //@
    --  @
  / _ \\ @
 |  __/ @
  \\___| @
        @@
0x0116  LATIN CAPITAL LETTER E WITH DOT ABOVE
    []  @
  _____ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x0117  LATIN SMALL LETTER E WITH DOT ABOVE
    [] @
    __ @
  / _ \\@
 |  __/@
  \\___|@
       @@
0x0118  LATIN CAPITAL LETTER E WITH OGONEK
        @
  _____ @
 | ____|@
 |  _|_ @
 |_____|@
    (__(@@
0x0119  LATIN SMALL LETTER E WITH OGONEK
       @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
    (_(@@
0x011A  LATIN CAPITAL LETTER E WITH CARON
   \\\\// @
  __\\/_ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x011B  LATIN SMALL LETTER E WITH CARON
   \\\\//@
    \\/ @
  / _ \\@
 |  __/@
  \\___|@
       @@
0x011C  LATIN CAPITAL LETTER G WITH CIRCUMFLEX
   _/\\_ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
0x011D  LATIN SMALL LETTER G WITH CIRCUMFLEX
     /\\ @
   _/_ \\@
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
0x011E  LATIN CAPITAL LETTER G WITH BREVE
   _\\/_ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
0x011F  LATIN SMALL LETTER G WITH BREVE
  \\___/ @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
0x0120  LATIN CAPITAL LETTER G WITH DOT ABOVE
   _[]_ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
0x0121  LATIN SMALL LETTER G WITH DOT ABOVE
   []   @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
0x0122  LATIN CAPITAL LETTER G WITH CEDILLA
   ____ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
   )__) @@
0x0123  LATIN SMALL LETTER G WITH CEDILLA
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |_))))@@
0x0124  LATIN CAPITAL LETTER H WITH CIRCUMFLEX
  _/ \\_ @
 | / \\ |@
 | |_| |@
 |  _  |@
 |_| |_|@
        @@
0x0125  LATIN SMALL LETTER H WITH CIRCUMFLEX
  _  /\\ @
 | |//\\ @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0126  LATIN CAPITAL LETTER H WITH STROKE
  _   _ @
 | |=| |@
 | |_| |@
 |  _  |@
 |_| |_|@
        @@
0x0127  LATIN SMALL LETTER H WITH STROKE
  _     @
 |=|__  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0128  LATIN CAPITAL LETTER I WITH TILDE
  /\\//@
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x0129  LATIN SMALL LETTER I WITH TILDE
    @
 /\\/@
 | |@
 | |@
 |_|@
    @@
0x012A  LATIN CAPITAL LETTER I WITH MACRON
 /___/@
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x012B  LATIN SMALL LETTER I WITH MACRON
  ____@
 /___/@
  | | @
  | | @
  |_| @
      @@
0x012C  LATIN CAPITAL LETTER I WITH BREVE
  \\__/@
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x012D  LATIN SMALL LETTER I WITH BREVE
    @
 \\_/@
 | |@
 | |@
 |_|@
    @@
0x012E  LATIN CAPITAL LETTER I WITH OGONEK
  ___ @
 |_ _|@
  | | @
  | | @
 |___|@
  (__(@@
0x012F  LATIN SMALL LETTER I WITH OGONEK
  _  @
 (_) @
 | | @
 | | @
 |_|_@
  (_(@@
0x0130  LATIN CAPITAL LETTER I WITH DOT ABOVE
  _[] @
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x0131  LATIN SMALL LETTER DOTLESS I
    @
  _ @
 | |@
 | |@
 |_|@
    @@
0x0132  LATIN CAPITAL LIGATURE IJ
  ___  _ @
 |_ _|| |@
  | | | |@
  | |_| |@
 |__|__/ @
         @@
0x0133  LATIN SMALL LIGATURE IJ
  _   _ @
 (_) (_)@
 | | | |@
 | | | |@
 |_|_/ |@
   |__/ @@
0x0134  LATIN CAPITAL LETTER J WITH CIRCUMFLEX
      /\\ @
     /_\\|@
  _  | | @
 | |_| | @
  \\___/  @
         @@
0x0135  LATIN SMALL LETTER J WITH CIRCUMFLEX
    /\\@
   /_\\@
   | |@
   | |@
  _/ |@
 |__/ @@
0x0136  LATIN CAPITAL LETTER K WITH CEDILLA
  _  _  @
 | |/ / @
 | ' /  @
 | . \\  @
 |_|\\_\\ @
    )__)@@
0x0137  LATIN SMALL LETTER K WITH CEDILLA
  _    @
 | | __@
 | |/ /@
 |   < @
 |_|\\_\\@
    )_)@@
0x0138  LATIN SMALL LETTER KRA
       @
  _ __ @
 | |/ \\@
 |   < @
 |_|\\_\\@
       @@
0x0139  LATIN CAPITAL LETTER L WITH ACUTE
  _   //@
 | | // @
 | |    @
 | |___ @
 |_____|@
        @@
0x013A  LATIN SMALL LETTER L WITH ACUTE
  //@
 | |@
 | |@
 | |@
 |_|@
    @@
0x013B  LATIN CAPITAL LETTER L WITH CEDILLA
  _     @
 | |    @
 | |    @
 | |___ @
 |_____|@
    )__)@@
0x013C  LATIN SMALL LETTER L WITH CEDILLA
  _   @
 | |  @
 | |  @
 | |  @
 |_|  @
   )_)@@
0x013D  LATIN CAPITAL LETTER L WITH CARON
  _ \\\\//@
 | | \\/ @
 | |    @
 | |___ @
 |_____|@
        @@
0x013E  LATIN SMALL LETTER L WITH CARON
  _ \\\\//@
 | | \\/ @
 | |    @
 | |    @
 |_|    @
        @@
0x013F  LATIN CAPITAL LETTER L WITH MIDDLE DOT
  _     @
 | |    @
 | | [] @
 | |___ @
 |_____|@
        @@
0x0140  LATIN SMALL LETTER L WITH MIDDLE DOT
  _    @
 | |   @
 | | []@
 | |   @
 |_|   @
       @@
0x0141  LATIN CAPITAL LETTER L WITH STROKE
  __    @
 | //   @
 |//|   @
 // |__ @
 |_____|@
        @@
0x0142  LATIN SMALL LETTER L WITH STROKE
  _ @
 | |@
 |//@
 //|@
 |_|@
    @@
0x0143  LATIN CAPITAL LETTER N WITH ACUTE
  _/ /_ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @@
0x0144  LATIN SMALL LETTER N WITH ACUTE
     _  @
  _ /_/ @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0145  LATIN CAPITAL LETTER N WITH CEDILLA
  _   _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
 )_)    @@
0x0146  LATIN SMALL LETTER N WITH CEDILLA
        @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| |_|@
 )_)    @@
0x0147  LATIN CAPITAL LETTER N WITH CARON
  _\\/ _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @@
0x0148  LATIN SMALL LETTER N WITH CARON
  \\\\//  @
  _\\/_  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0149  LATIN SMALL LETTER N PRECEDED BY APOSTROPHE
          @
  _  __   @
 ( )| '_\\ @
 |/| | | |@
   |_| |_|@
          @@
0x014A  LATIN CAPITAL LETTER ENG
  _   _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\ |@
     )_)@@
0x014B  LATIN SMALL LETTER ENG
  _ __  @
 | '_ \\ @
 | | | |@
 |_| | |@
     | |@
    |__ @@
0x014C  LATIN CAPITAL LETTER O WITH MACRON
   ____ @
  /_ _/ @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
0x014D  LATIN SMALL LETTER O WITH MACRON
   ____ @
  /_ _/ @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
0x014E  LATIN CAPITAL LETTER O WITH BREVE
  \\   / @
   _-_  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x014F  LATIN SMALL LETTER O WITH BREVE
  \\   / @
   _-_  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x0150  LATIN CAPITAL LETTER O WITH DOUBLE ACUTE
    ___ @
   /_/_/@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x0151  LATIN SMALL LETTER O WITH DOUBLE ACUTE
    ___ @
   /_/_/@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x0152  LATIN CAPITAL LIGATURE OE
   ___  ___ @
  / _ \\| __|@
 | | | |  | @
 | |_| | |__@
  \\___/|____@
            @@
0x0153  LATIN SMALL LIGATURE OE
             @
   ___   ___ @
  / _ \\ / _ \\@
 | (_) |  __/@
  \\___/ \\___|@
             @@
0x0154  LATIN CAPITAL LETTER R WITH ACUTE
  _/_/  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
        @@
0x0155  LATIN SMALL LETTER R WITH ACUTE
     __@
  _ /_/@
 | '__|@
 | |   @
 |_|   @
       @@
0x0156  LATIN CAPITAL LETTER R WITH CEDILLA
  ____  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
 )_)    @@
0x0157  LATIN SMALL LETTER R WITH CEDILLA
       @
  _ __ @
 | '__|@
 | |   @
 |_|   @
   )_) @@
0x0158  LATIN CAPITAL LETTER R WITH CARON
  _\\_/  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
        @@
0x0159  LATIN SMALL LETTER R WITH CARON
  \\\\// @
  _\\/_ @
 | '__|@
 | |   @
 |_|   @
       @@
0x015A  LATIN CAPITAL LETTER S WITH ACUTE
  _/_/  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
0x015B  LATIN SMALL LETTER S WITH ACUTE
    __@
  _/_/@
 / __|@
 \\__ \\@
 |___/@
      @@
0x015C  LATIN CAPITAL LETTER S WITH CIRCUMFLEX
  _/\\_  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
0x015D  LATIN SMALL LETTER S WITH CIRCUMFLEX
      @
  /_\\_@
 / __|@
 \\__ \\@
 |___/@
      @@
0x015E  LATIN CAPITAL LETTER S WITH CEDILLA
  ____  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
    )__)@@
0x015F  LATIN SMALL LETTER S WITH CEDILLA
      @
  ___ @
 / __|@
 \\__ \\@
 |___/@
   )_)@@
0x0160  LATIN CAPITAL LETTER S WITH CARON
  _\\_/  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
0x0161  LATIN SMALL LETTER S WITH CARON
  \\\\//@
  _\\/ @
 / __|@
 \\__ \\@
 |___/@
      @@
0x0162  LATIN CAPITAL LETTER T WITH CEDILLA
  _____ @
 |_   _|@
   | |  @
   | |  @
   |_|  @
    )__)@@
0x0163  LATIN SMALL LETTER T WITH CEDILLA
  _   @
 | |_ @
 | __|@
 | |_ @
  \\__|@
   )_)@@
0x0164  LATIN CAPITAL LETTER T WITH CARON
  _____ @
 |_   _|@
   | |  @
   | |  @
   |_|  @
        @@
0x0165  LATIN SMALL LETTER T WITH CARON
  \\/  @
 | |_ @
 | __|@
 | |_ @
  \\__|@
      @@
0x0166  LATIN CAPITAL LETTER T WITH STROKE
  _____ @
 |_   _|@
   | |  @
  -|-|- @
   |_|  @
        @@
0x0167  LATIN SMALL LETTER T WITH STROKE
  _   @
 | |_ @
 | __|@
 |-|_ @
  \\__|@
      @@
0x0168  LATIN CAPITAL LETTER U WITH TILDE
        @
  _/\\/_ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x0169  LATIN SMALL LETTER U WITH TILDE
        @
  _/\\/_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x016A  LATIN CAPITAL LETTER U WITH MACRON
   ____ @
  /__ _/@
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x016B  LATIN SMALL LETTER U WITH MACRON
   ____ @
  / _  /@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x016C  LATIN CAPITAL LETTER U WITH BREVE
        @
   \\_/_ @
 | | | |@
 | |_| |@
  \\____|@
        @@
0x016D  LATIN SMALL LETTER U WITH BREVE
        @
   \\_/_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x016E  LATIN CAPITAL LETTER U WITH RING ABOVE
    O   @
  __  _ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x016F  LATIN SMALL LETTER U WITH RING ABOVE
    O   @
  __ __ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x0170  LATIN CAPITAL LETTER U WITH DOUBLE ACUTE
   -- --@
  /_//_/@
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x0171  LATIN SMALL LETTER U WITH DOUBLE ACUTE
    ____@
  _/_/_/@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x0172  LATIN CAPITAL LETTER U WITH OGONEK
  _   _ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
    (__(@@
0x0173  LATIN SMALL LETTER U WITH OGONEK
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
     (_(@@
0x0174  LATIN CAPITAL LETTER W WITH CIRCUMFLEX
 __    /\\  __@
 \\ \\  //\\\\/ /@
  \\ \\ /\\ / / @
   \\ V  V /  @
    \\_/\\_/   @
             @@
0x0175  LATIN SMALL LETTER W WITH CIRCUMFLEX
      /\\   @
 __  //\\\\__@
 \\ \\ /\\ / /@
  \\ V  V / @
   \\_/\\_/  @
           @@
0x0176  LATIN CAPITAL LETTER Y WITH CIRCUMFLEX
    /\\  @
 __//\\\\ @
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
0x0177  LATIN SMALL LETTER Y WITH CIRCUMFLEX
    /\\  @
   //\\\\ @
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
0x0178  LATIN CAPITAL LETTER Y WITH DIAERESIS
  []  []@
 __    _@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
0x0179  LATIN CAPITAL LETTER Z WITH ACUTE
  __/_/@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
0x017A  LATIN SMALL LETTER Z WITH ACUTE
    _ @
  _/_/@
 |_  /@
  / / @
 /___|@
      @@
0x017B  LATIN CAPITAL LETTER Z WITH DOT ABOVE
  __[]_@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
0x017C  LATIN SMALL LETTER Z WITH DOT ABOVE
   [] @
  ____@
 |_  /@
  / / @
 /___|@
      @@
0x017D  LATIN CAPITAL LETTER Z WITH CARON
  _\\_/_@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
0x017E  LATIN SMALL LETTER Z WITH CARON
  \\\\//@
  _\\/_@
 |_  /@
  / / @
 /___|@
      @@
0x017F  LATIN SMALL LETTER LONG S
     __ @
    / _|@
 |-| |  @
 |-| |  @
   |_|  @
        @@
0x02C7  CARON
 \\\\//@
  \\/ @
    $@
    $@
    $@
    $@@
0x02D8  BREVE
 \\\\_//@
  \\_/ @
     $@
     $@
     $@
     $@@
0x02D9  DOT ABOVE
 []@
  $@
  $@
  $@
  $@
  $@@
0x02DB  OGONEK
    $@
    $@
    $@
    $@
    $@
 )_) @@
0x02DD  DOUBLE ACUTE ACCENT
  _ _ @
 /_/_/@
     $@
     $@
     $@
     $@@
0xCA0  KANNADA LETTER TTHA
   _____)@
  /_ ___/@
  / _ \\  @
 | (_) | @
 $\\___/$ @
         @@
0x2013  EN DASH
          @
          @
  _______ @
 |_______|@
     $    @
          @@
0x2014  EM DASH
              @
              @
  ___________ @
 |___________|@
       $      @
              @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
  $ @
  $ @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
  $ @
  $ @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
      @
  /|/|@
 (_|_)@
   $  @
   $  @
      @@
0x201D  RIGHT DOUBLE QUOTATION MARK
  _ _ @
 ( | )@
 |/|/ @
   $  @
   $  @
      @@
0x2022  BULLET
     @
  __ @
 /  \\@
 \\__/@
  $  @
     @@
0x2026  HORIZONTAL ELLIPSIS
        @
        @
        @
  _ _ _ @
 (_|_|_)@
        @@
0x20AC  EURO SIGN
     ____ @
 ___/ ___|@
 __| |    @
   | |___ @
    \\____|@
          @@
         `),nl.parseFont(`Slant`,`flf2a$ 6 5 16 15 11 0 18319
Slant by Glenn Chappell 3/93 -- based on Standard
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Updated 2026.11.19 by Kkkermit. Added characters: ‘ ’ “ ” – — … • €
     $$@
    $$ @
   $$  @
  $$   @
 $$    @
$$     @@
    __@
   / /@
  / / @
 /_/  @
(_)   @
      @@
 _ _ @
( | )@
|/|/ @
 $   @
$    @
     @@
     __ __ @
  __/ // /_@
 /_  _  __/@
/_  _  __/ @
 /_//_/    @
           @@
     __@
   _/ /@
  / __/@
 (_  ) @
/  _/  @
/_/    @@
   _   __@
  (_)_/_/@
   _/_/  @
 _/_/_   @
/_/ (_)  @
         @@
   ___   @
  ( _ )  @
 / __ \\/|@
/ /_/  < @
\\____/\\/ @
         @@
  _ @
 ( )@
 |/ @
 $  @
$   @
    @@
     __@
   _/_/@
  / /  @
 / /   @
/ /    @
|_|    @@
     _ @
    | |@
    / /@
   / / @
 _/_/  @
/_/    @@
       @
  __/|_@
 |    /@
/_ __| @
 |/    @
       @@
       @
    __ @
 __/ /_@
/_  __/@
 /_/   @
       @@
   @
   @
   @
 _ @
( )@
|/ @@
       @
       @
 ______@
/_____/@
  $    @
       @@
   @
   @
   @
 _ @
(_)@
   @@
       __@
     _/_/@
   _/_/  @
 _/_/    @
/_/      @
         @@
   ____ @
  / __ \\@
 / / / /@
/ /_/ / @
\\____/  @
        @@
   ___@
  <  /@
  / / @
 / /  @
/_/   @
      @@
   ___ @
  |__ \\@
  __/ /@
 / __/ @
/____/ @
       @@
   _____@
  |__  /@
   /_ < @
 ___/ / @
/____/  @
        @@
   __ __@
  / // /@
 / // /_@
/__  __/@
  /_/   @
        @@
    ______@
   / ____/@
  /___ \\  @
 ____/ /  @
/_____/   @
          @@
   _____@
  / ___/@
 / __ \\ @
/ /_/ / @
\\____/  @
        @@
 _____@
/__  /@
  / / @
 / /  @
/_/   @
      @@
   ____ @
  ( __ )@
 / __  |@
/ /_/ / @
\\____/  @
        @@
   ____ @
  / __ \\@
 / /_/ /@
 \\__, / @
/____/  @
        @@
     @
   _ @
  (_)@
 _   @
(_)  @
     @@
     @
   _ @
  (_)@
 _   @
( )  @
|/   @@
  __@
 / /@
/ / @
\\ \\ @
 \\_\\@
    @@
       @
  _____@
 /____/@
/____/ @
  $    @
       @@
__  @
\\ \\ @
 \\ \\@
 / /@
/_/ @
    @@
  ___ @
 /__ \\@
  / _/@
 /_/  @
(_)   @
      @@
   ______ @
  / ____ \\@
 / / __ \`/@
/ / /_/ / @
\\ \\__,_/  @
 \\____/   @@
    ___ @
   /   |@
  / /| |@
 / ___ |@
/_/  |_|@
        @@
    ____ @
   / __ )@
  / __  |@
 / /_/ / @
/_____/  @
         @@
   ______@
  / ____/@
 / /     @
/ /___   @
\\____/   @
         @@
    ____ @
   / __ \\@
  / / / /@
 / /_/ / @
/_____/  @
         @@
    ______@
   / ____/@
  / __/   @
 / /___   @
/_____/   @
          @@
    ______@
   / ____/@
  / /_    @
 / __/    @
/_/       @
          @@
   ______@
  / ____/@
 / / __  @
/ /_/ /  @
\\____/   @
         @@
    __  __@
   / / / /@
  / /_/ / @
 / __  /  @
/_/ /_/   @
          @@
    ____@
   /  _/@
   / /  @
 _/ /   @
/___/   @
        @@
       __@
      / /@
 __  / / @
/ /_/ /  @
\\____/   @
         @@
    __ __@
   / //_/@
  / ,<   @
 / /| |  @
/_/ |_|  @
         @@
    __ @
   / / @
  / /  @
 / /___@
/_____/@
       @@
    __  ___@
   /  |/  /@
  / /|_/ / @
 / /  / /  @
/_/  /_/   @
           @@
    _   __@
   / | / /@
  /  |/ / @
 / /|  /  @
/_/ |_/   @
          @@
   ____ @
  / __ \\@
 / / / /@
/ /_/ / @
\\____/  @
        @@
    ____ @
   / __ \\@
  / /_/ /@
 / ____/ @
/_/      @
         @@
   ____ @
  / __ \\@
 / / / /@
/ /_/ / @
\\___\\_\\ @
        @@
    ____ @
   / __ \\@
  / /_/ /@
 / _, _/ @
/_/ |_|  @
         @@
   _____@
  / ___/@
  \\__ \\ @
 ___/ / @
/____/  @
        @@
  ______@
 /_  __/@
  / /   @
 / /    @
/_/     @
        @@
   __  __@
  / / / /@
 / / / / @
/ /_/ /  @
\\____/   @
         @@
 _    __@
| |  / /@
| | / / @
| |/ /  @
|___/   @
        @@
 _       __@
| |     / /@
| | /| / / @
| |/ |/ /  @
|__/|__/   @
           @@
   _  __@
  | |/ /@
  |   / @
 /   |  @
/_/|_|  @
        @@
__  __@
\\ \\/ /@
 \\  / @
 / /  @
/_/   @
      @@
 _____@
/__  /@
  / / @
 / /__@
/____/@
      @@
     ___@
    / _/@
   / /  @
  / /   @
 / /    @
/__/    @@
__    @
\\ \\   @
 \\ \\  @
  \\ \\ @
   \\_\\@
      @@
     ___@
    /  /@
    / / @
   / /  @
 _/ /   @
/__/    @@
  //|@
 |/||@
  $  @
 $   @
$    @
     @@
       @
       @
       @
       @
 ______@
/_____/@@
  _ @
 ( )@
  V @
 $  @
$   @
    @@
        @
  ____ _@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
    __  @
   / /_ @
  / __ \\@
 / /_/ /@
/_.___/ @
        @@
       @
  _____@
 / ___/@
/ /__  @
\\___/  @
       @@
       __@
  ____/ /@
 / __  / @
/ /_/ /  @
\\__,_/   @
         @@
      @
  ___ @
 / _ \\@
/  __/@
\\___/ @
      @@
    ____@
   / __/@
  / /_  @
 / __/  @
/_/     @
        @@
         @
   ____ _@
  / __ \`/@
 / /_/ / @
 \\__, /  @
/____/   @@
    __  @
   / /_ @
  / __ \\@
 / / / /@
/_/ /_/ @
        @@
    _ @
   (_)@
  / / @
 / /  @
/_/   @
      @@
       _ @
      (_)@
     / / @
    / /  @
 __/ /   @
/___/    @@
    __  @
   / /__@
  / //_/@
 / ,<   @
/_/|_|  @
        @@
    __@
   / /@
  / / @
 / /  @
/_/   @
      @@
            @
   ____ ___ @
  / __ \`__ \\@
 / / / / / /@
/_/ /_/ /_/ @
            @@
        @
   ____ @
  / __ \\@
 / / / /@
/_/ /_/ @
        @@
       @
  ____ @
 / __ \\@
/ /_/ /@
\\____/ @
       @@
         @
    ____ @
   / __ \\@
  / /_/ /@
 / .___/ @
/_/      @@
        @
  ____ _@
 / __ \`/@
/ /_/ / @
\\__, /  @
  /_/   @@
        @
   _____@
  / ___/@
 / /    @
/_/     @
        @@
        @
   _____@
  / ___/@
 (__  ) @
/____/  @
        @@
   __ @
  / /_@
 / __/@
/ /_  @
\\__/  @
      @@
        @
  __  __@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
       @
 _   __@
| | / /@
| |/ / @
|___/  @
       @@
          @
 _      __@
| | /| / /@
| |/ |/ / @
|__/|__/  @
          @@
        @
   _  __@
  | |/_/@
 _>  <  @
/_/|_|  @
        @@
         @
   __  __@
  / / / /@
 / /_/ / @
 \\__, /  @
/____/   @@
     @
 ____@
/_  /@
 / /_@
/___/@
     @@
     __@
   _/_/@
 _/_/  @
< <    @
/ /    @
\\_\\    @@
     __@
    / /@
   / / @
  / /  @
 / /   @
/_/    @@
     _ @
    | |@
    / /@
   _>_>@
 _/_/  @
/_/    @@
  /\\//@
 //\\/ @
  $   @
 $    @
$     @
      @@
    _  _ @
   (_)(_)@
  / _ |  @
 / __ |  @
/_/ |_|  @
         @@
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\____/   @
         @@
   _   _ @
  (_)_(_)@
 / __ \`/ @
/ /_/ /  @
\\__,_/   @
         @@
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\__,_/   @
         @@
     ____ @
    / __ \\@
   / / / /@
  / /_| | @
 / //__/  @
/_/       @@
160  NO-BREAK SPACE
     $$@
    $$ @
   $$  @
  $$   @
 $$    @
$$     @@
161  INVERTED EXCLAMATION MARK
    _ @
   (_)@
  / / @
 / /  @
/_/   @
      @@
162  CENT SIGN
     __@
  __/ /@
 / ___/@
/ /__  @
\\  _/  @
/_/    @@
163  POUND SIGN
     ____ @
    / ,__\\@
 __/ /_   @
 _/ /___  @
(_,____/  @
          @@
164  CURRENCY SIGN
    /|___/|@
   | __  / @
  / /_/ /  @
 /___  |   @
|/   |/    @
           @@
165  YEN SIGN
    ____@
  _| / /@
 /_  __/@
/_  __/ @
 /_/    @
        @@
166  BROKEN BAR
     __@
    / /@
   /_/ @
  __   @
 / /   @
/_/    @@
167  SECTION SIGN
     __ @
   _/ _)@
  / | | @
 | || | @
 | |_/  @
(__/    @@
168  DIAERESIS
  _   _ @
 (_) (_)@
  $   $ @
 $   $  @
$   $   @
        @@
169  COPYRIGHT SIGN
    ______  @
   / _____\\ @
  / / ___/ |@
 / / /__  / @
|  \\___/ /  @
 \\______/   @@
170  FEMININE ORDINAL INDICATOR
   ___ _@
  / _ \`/@
 _\\_,_/ @
/____/  @
 $      @
        @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
  ____@
 / / /@
/ / / @
\\ \\ \\ @
 \\_\\_\\@
      @@
172  NOT SIGN
       @
 ______@
/___  /@
   /_/ @
 $     @
       @@
173  SOFT HYPHEN
      @
      @
 _____@
/____/@
  $   @
      @@
174  REGISTERED SIGN
    ______  @
   / ___  \\ @
  / / _ \\  |@
 / / , _/ / @
| /_/|_| /  @
 \\______/   @@
175  MACRON
 ______@
/_____/@
  $    @
 $     @
$      @
       @@
176  DEGREE SIGN
  ___ @
 / _ \\@
/ // /@
\\___/ @
 $    @
      @@
177  PLUS-MINUS SIGN
      __ @
   __/ /_@
  /_  __/@
 __/_/_  @
/_____/  @
         @@
178  SUPERSCRIPT TWO
   ___ @
  |_  |@
 / __/ @
/____/ @
 $     @
       @@
179  SUPERSCRIPT THREE
   ____@
  |_  /@
 _/_ < @
/____/ @
 $     @
       @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
 $  @
$   @
    @@
181  MICRO SIGN
          @
    __  __@
   / / / /@
  / /_/ / @
 / ._,_/  @
/_/       @@
182  PILCROW SIGN
  _______@
 / _    /@
/ (/ / / @
\\_  / /  @
 /_/_/   @
         @@
183  MIDDLE DOT
   @
 _ @
(_)@
 $ @
$  @
   @@
184  CEDILLA
   @
   @
   @
   @
 _ @
/_)@@
185  SUPERSCRIPT ONE
  ___@
 <  /@
 / / @
/_/  @
$    @
     @@
186  MASCULINE ORDINAL INDICATOR
   ___ @
  / _ \\@
 _\\___/@
/____/ @
 $     @
       @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
____  @
\\ \\ \\ @
 \\ \\ \\@
 / / /@
/_/_/ @
      @@
188  VULGAR FRACTION ONE QUARTER
  ___   __ @
 <  / _/_/ @
 / /_/_/___@
/_//_// / /@
 /_/ /_  _/@
      /_/  @@
189  VULGAR FRACTION ONE HALF
  ___   __   @
 <  / _/_/__ @
 / /_/_/|_  |@
/_//_/ / __/ @
 /_/  /____/ @
             @@
190  VULGAR FRACTION THREE QUARTERS
   ____    __ @
  |_  /  _/_/ @
 _/_ < _/_/___@
/____//_// / /@
    /_/ /_  _/@
         /_/  @@
191  INVERTED QUESTION MARK
    _ @
   (_)@
 _/ / @
/ _/_ @
\\___/ @
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
    __ @
   _\\_\\@
  / _ |@
 / __ |@
/_/ |_|@
       @@
193  LATIN CAPITAL LETTER A WITH ACUTE
     __@
   _/_/@
  / _ |@
 / __ |@
/_/ |_|@
       @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
     //|@
   _|/||@
  / _ | @
 / __ | @
/_/ |_| @
        @@
195  LATIN CAPITAL LETTER A WITH TILDE
     /\\//@
   _//\\/ @
  / _ |  @
 / __ |  @
/_/ |_|  @
         @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
    _  _ @
   (_)(_)@
  / _ |  @
 / __ |  @
/_/ |_|  @
         @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
    (())@
   /   |@
  / /| |@
 / ___ |@
/_/  |_|@
        @@
198  LATIN CAPITAL LETTER AE
    __________@
   /     ____/@
  / /|  __/   @
 / __  /___   @
/_/ /_____/   @
              @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ______@
  / ____/@
 / /     @
/ /___   @
\\____/   @
 /_)     @@
200  LATIN CAPITAL LETTER E WITH GRAVE
    __ @
   _\\_\\@
  / __/@
 / _/  @
/___/  @
       @@
201  LATIN CAPITAL LETTER E WITH ACUTE
     __@
   _/_/@
  / __/@
 / _/  @
/___/  @
       @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
     //|@
   _|/||@
  / __/ @
 / _/   @
/___/   @
        @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
    _  _ @
   (_)(_)@
  / __/  @
 / _/    @
/___/    @
         @@
204  LATIN CAPITAL LETTER I WITH GRAVE
    __ @
   _\\_\\@
  /  _/@
 _/ /  @
/___/  @
       @@
205  LATIN CAPITAL LETTER I WITH ACUTE
     __@
   _/_/@
  /  _/@
 _/ /  @
/___/  @
       @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
     //|@
   _|/||@
  /  _/ @
 _/ /   @
/___/   @
        @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
    _  _ @
   (_)(_)@
  /  _/  @
 _/ /    @
/___/    @
         @@
208  LATIN CAPITAL LETTER ETH
     ____ @
    / __ \\@
 __/ /_/ /@
/_  __/ / @
 /_____/  @
          @@
209  LATIN CAPITAL LETTER N WITH TILDE
     /\\//@
   _//\\/ @
  / |/ / @
 /    /  @
/_/|_/   @
         @@
210  LATIN CAPITAL LETTER O WITH GRAVE
    __ @
  __\\_\\@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
211  LATIN CAPITAL LETTER O WITH ACUTE
     __@
  __/_/@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
    //|@
  _|/||@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
213  LATIN CAPITAL LETTER O WITH TILDE
    /\\//@
  _//\\/ @
 / __ \\ @
/ /_/ / @
\\____/  @
        @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
215  MULTIPLICATION SIGN
     @
     @
 /|/|@
 > < @
|/|/ @
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   _____ @
  / _// \\@
 / //// /@
/ //// / @
\\_//__/  @
         @@
217  LATIN CAPITAL LETTER U WITH GRAVE
    __  @
  __\\_\\_@
 / / / /@
/ /_/ / @
\\____/  @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
     __ @
  __/_/_@
 / / / /@
/ /_/ / @
\\____/  @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
    //| @
  _|/||_@
 / / / /@
/ /_/ / @
\\____/  @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\____/   @
         @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
   __ @
__/_/_@
\\ \\/ /@
 \\  / @
 /_/  @
      @@
222  LATIN CAPITAL LETTER THORN
    __  @
   / /_ @
  / __ \\@
 / ____/@
/_/     @
        @@
223  LATIN SMALL LETTER SHARP S
     ____ @
    / __ \\@
   / / / /@
  / /_| | @
 / //__/  @
/_/       @@
224  LATIN SMALL LETTER A WITH GRAVE
    __  @
  __\\_\\_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
225  LATIN SMALL LETTER A WITH ACUTE
     __ @
  __/_/_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
    //| @
  _|/||_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
227  LATIN SMALL LETTER A WITH TILDE
    /\\//@
  _//\\/_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
228  LATIN SMALL LETTER A WITH DIAERESIS
   _   _ @
  (_)_(_)@
 / __ \`/ @
/ /_/ /  @
\\__,_/   @
         @@
229  LATIN SMALL LETTER A WITH RING ABOVE
     __ @
  __(())@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
230  LATIN SMALL LETTER AE
           @
  ____ ___ @
 / __ \` _ \\@
/ /_/   __/@
\\__,_____/ @
           @@
231  LATIN SMALL LETTER C WITH CEDILLA
       @
  _____@
 / ___/@
/ /__  @
\\___/  @
/_)    @@
232  LATIN SMALL LETTER E WITH GRAVE
   __ @
  _\\_\\@
 / _ \\@
/  __/@
\\___/ @
      @@
233  LATIN SMALL LETTER E WITH ACUTE
    __@
  _/_/@
 / _ \\@
/  __/@
\\___/ @
      @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
    //|@
  _|/||@
 / _ \\ @
/  __/ @
\\___/  @
       @@
235  LATIN SMALL LETTER E WITH DIAERESIS
   _  _ @
  (_)(_)@
 / _ \\  @
/  __/  @
\\___/   @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
   __ @
   \\_\\@
  / / @
 / /  @
/_/   @
      @@
237  LATIN SMALL LETTER I WITH ACUTE
    __@
   /_/@
  / / @
 / /  @
/_/   @
      @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
    //|@
   |/||@
  / /  @
 / /   @
/_/    @
       @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / /   @
 / /    @
/_/     @
        @@
240  LATIN SMALL LETTER ETH
     || @
    =||=@
 ___ || @
/ __\` | @
\\____/  @
        @@
241  LATIN SMALL LETTER N WITH TILDE
     /\\//@
   _//\\/ @
  / __ \\ @
 / / / / @
/_/ /_/  @
         @@
242  LATIN SMALL LETTER O WITH GRAVE
    __ @
  __\\_\\@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
243  LATIN SMALL LETTER O WITH ACUTE
     __@
  __/_/@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
    //|@
  _|/||@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
245  LATIN SMALL LETTER O WITH TILDE
    /\\//@
  _//\\/ @
 / __ \\ @
/ /_/ / @
\\____/  @
        @@
246  LATIN SMALL LETTER O WITH DIAERESIS
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
247  DIVISION SIGN
       @
    _  @
 __(_)_@
/_____/@
 (_)   @
       @@
248  LATIN SMALL LETTER O WITH STROKE
        @
  _____ @
 / _// \\@
/ //// /@
\\_//__/ @
        @@
249  LATIN SMALL LETTER U WITH GRAVE
    __  @
  __\\_\\_@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
250  LATIN SMALL LETTER U WITH ACUTE
     __ @
  __/_/_@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
    //| @
  _|/||_@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\__,_/   @
         @@
253  LATIN SMALL LETTER Y WITH ACUTE
      __ @
   __/_/_@
  / / / /@
 / /_/ / @
 \\__, /  @
/____/   @@
254  LATIN SMALL LETTER THORN
     __  @
    / /_ @
   / __ \\@
  / /_/ /@
 / .___/ @
/_/      @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
    _   _ @
   (_) (_)@
  / / / / @
 / /_/ /  @
 \\__, /   @
/____/    @@
0x2013  EN DASH
         @
         @
 ________@
/_______/@
  $      @
         @@
0x2014  EM DASH
             @
             @
 ____________@
/___________/@
  $          @
             @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
 $  @
$   @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
 $  @
$   @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
     @
 /|/|@
(_|_)@
 $   @
$    @
     @@
0x201D  RIGHT DOUBLE QUOTATION MARK
 _ _ @
( | )@
|/|/ @
 $   @
$    @
     @@
0x2022  BULLET
     @
  __ @
 /  \\@
/__/ @
$    @
     @@
0x2026  HORIZONTAL ELLIPSIS
       @
       @
       @
 _ _ _ @
(_|_|_)@
       @@
0x20AC  EURO SIGN
     ______@
 ___/ ____/@
___/ /     @
  / /___   @
  \\____/   @
           @@
`),nl.parseFont(`Banner`,`flf2a$ 8 7 54 0 12 0 64 185
banner.flf version 2 by Ryan Youck (youck@cs.uregina.ca)
(From a unix program called banner)
I am not responsible for use of this font  
Thanks to Glenn Chappell for his help
Katakana characters by Vinney Thai <ssfiit@eris.cs.umb.edu>
Cyrillic characters from "koi8x8" BDF font.
Date: August 11, 1994

Merged by John Cowan <cowan@ccil.org>
Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@@
 ###$@
 ###$@
 ###$@
  # $@
    $@
 ###$@
 ###$@
    $@@
 ### ###$@
 ### ###$@
  #   # $@
 $      $@
 $      $@
        $@
        $@
        $@@
   # #  $@
   # #  $@
 #######$@
   # #  $@
 #######$@
   # #  $@
   # #  $@
        $@@
  ##### $@
 #  #  #$@
 #  #   $@
  ##### $@
    #  #$@
 #  #  #$@
  ##### $@
        $@@
 ###   #$@
 # #  # $@
 ### #  $@
    #   $@
   # ###$@
  #  # #$@
 #   ###$@
        $@@
   ##   $@
  #  #  $@
   ##   $@
  ###   $@
 #   # #$@
 #    # $@
  ###  #$@
        $@@
 ###$@
 ###$@
  # $@
 #  $@
    $@
    $@
    $@
    $@@
   ##$@
  #  $@
 #   $@
 #   $@
 #   $@
  #  $@
   ##$@
     $@@
 ##  $@
   # $@
    #$@
    #$@
    #$@
   # $@
 ##  $@
     $@@
        $@
  #   # $@
   # #  $@
 #######$@
   # #  $@
  #   # $@
        $@
        $@@
      $@
   #  $@
   #  $@
 #####$@
   #  $@
   #  $@
      $@
      $@@
    $@
    $@
    $@
    $@
 ###$@
 ###$@
  # $@
 #  $@@
      $@
      $@
      $@
 #####$@
      $@
      $@
      $@
      $@@
    $@
    $@
    $@
    $@
 ###$@
 ###$@
 ###$@
    $@@
       #$@
      # $@
     #  $@
    #   $@
   #    $@
  #     $@
 #      $@
        $@@
   ###  $@
  #   # $@
 #     #$@
 #     #$@
 #     #$@
  #   # $@
   ###  $@
        $@@
   #  $@
  ##  $@
 # #  $@
   #  $@
   #  $@
   #  $@
 #####$@
      $@@
  ##### $@
 #     #$@
       #$@
  ##### $@
 #      $@
 #      $@
 #######$@
        $@@
  ##### $@
 #     #$@
       #$@
  ##### $@
       #$@
 #     #$@
  ##### $@
        $@@
 #      $@
 #    # $@
 #    # $@
 #    # $@
 #######$@
      # $@
      # $@
        $@@
 #######$@
 #      $@
 #      $@
 ###### $@
       #$@
 #     #$@
  ##### $@
        $@@
  ##### $@
 #     #$@
 #      $@
 ###### $@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #######$@
 #    # $@
     #  $@
    #   $@
   #    $@
   #    $@
   #    $@
        $@@
  ##### $@
 #     #$@
 #     #$@
  ##### $@
 #     #$@
 #     #$@
  ##### $@
        $@@
  ##### $@
 #     #$@
 #     #$@
  ######$@
       #$@
 #     #$@
  ##### $@
        $@@
  # $@
 ###$@
  # $@
    $@
  # $@
 ###$@
  # $@
    $@@
    $@
 ###$@
 ###$@
    $@
 ###$@
 ###$@
  # $@
 #  $@@
    #$@
   # $@
  #  $@
 #   $@
  #  $@
   # $@
    #$@
     $@@
      $@
      $@
 #####$@
      $@
 #####$@
      $@
      $@
      $@@
 #   $@
  #  $@
   # $@
    #$@
   # $@
  #  $@
 #   $@
     $@@
  ##### $@
 #     #$@
       #$@
    ### $@
    #   $@
        $@
    #   $@
        $@@
  ##### $@
 #     #$@
 # ### #$@
 # ### #$@
 # #### $@
 #      $@
  ##### $@
        $@@
    #   $@
   # #  $@
  #   # $@
 #     #$@
 #######$@
 #     #$@
 #     #$@
        $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
        $@@
  ##### $@
 #     #$@
 #      $@
 #      $@
 #      $@
 #     #$@
  ##### $@
        $@@
 ###### $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 ###### $@
        $@@
 #######$@
 #      $@
 #      $@
 #####  $@
 #      $@
 #      $@
 #######$@
        $@@
 #######$@
 #      $@
 #      $@
 #####  $@
 #      $@
 #      $@
 #      $@
        $@@
  ##### $@
 #     #$@
 #      $@
 #  ####$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #     #$@
 #     #$@
 #     #$@
 #######$@
 #     #$@
 #     #$@
 #     #$@
        $@@
 ###$@
  # $@
  # $@
  # $@
  # $@
  # $@
 ###$@
    $@@
       #$@
       #$@
       #$@
       #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #    #$@
 #   # $@
 #  #  $@
 ###   $@
 #  #  $@
 #   # $@
 #    #$@
       $@@
 #      $@
 #      $@
 #      $@
 #      $@
 #      $@
 #      $@
 #######$@
        $@@
 #     #$@
 ##   ##$@
 # # # #$@
 #  #  #$@
 #     #$@
 #     #$@
 #     #$@
        $@@
 #     #$@
 ##    #$@
 # #   #$@
 #  #  #$@
 #   # #$@
 #    ##$@
 #     #$@
        $@@
 #######$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #######$@
        $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #      $@
 #      $@
 #      $@
        $@@
  ##### $@
 #     #$@
 #     #$@
 #     #$@
 #   # #$@
 #    # $@
  #### #$@
        $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #   #  $@
 #    # $@
 #     #$@
        $@@
  ##### $@
 #     #$@
 #      $@
  ##### $@
       #$@
 #     #$@
  ##### $@
        $@@
 #######$@
    #   $@
    #   $@
    #   $@
    #   $@
    #   $@
    #   $@
        $@@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  #   # $@
   # #  $@
    #   $@
        $@@
 #     #$@
 #  #  #$@
 #  #  #$@
 #  #  #$@
 #  #  #$@
 #  #  #$@
  ## ## $@
        $@@
 #     #$@
  #   # $@
   # #  $@
    #   $@
   # #  $@
  #   # $@
 #     #$@
        $@@
 #     #$@
  #   # $@
   # #  $@
    #   $@
    #   $@
    #   $@
    #   $@
        $@@
 #######$@
      # $@
     #  $@
    #   $@
   #    $@
  #     $@
 #######$@
        $@@
 #####$@
 #    $@
 #    $@
 #    $@
 #    $@
 #    $@
 #####$@
      $@@
 #      $@
  #     $@
   #    $@
    #   $@
     #  $@
      # $@
       #$@
        $@@
 #####$@
     #$@
     #$@
     #$@
     #$@
     #$@
 #####$@
      $@@
   #  $@
  # # $@
 #   #$@
      $@
      $@
      $@
      $@
      $@@
        $@
        $@
        $@
        $@
        $@
        $@
        $@
 #######$@@
 ###$@
 ###$@
  # $@
   #$@
    $@
    $@
    $@
    $@@
       $@
   ##  $@
  #  # $@
 #    #$@
 ######$@
 #    #$@
 #    #$@
       $@@
       $@
 ##### $@
 #    #$@
 ##### $@
 #    #$@
 #    #$@
 ##### $@
       $@@
       $@
  #### $@
 #    #$@
 #     $@
 #     $@
 #    #$@
  #### $@
       $@@
       $@
 ##### $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
 ##### $@
       $@@
       $@
 ######$@
 #     $@
 ##### $@
 #     $@
 #     $@
 ######$@
       $@@
       $@
 ######$@
 #     $@
 ##### $@
 #     $@
 #     $@
 #     $@
       $@@
       $@
  #### $@
 #    #$@
 #     $@
 #  ###$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
 #    #$@
 ######$@
 #    #$@
 #    #$@
 #    #$@
       $@@
  $@
 #$@
 #$@
 #$@
 #$@
 #$@
 #$@
  $@@
       $@
      #$@
      #$@
      #$@
      #$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
 #   # $@
 ####  $@
 #  #  $@
 #   # $@
 #    #$@
       $@@
       $@
 #     $@
 #     $@
 #     $@
 #     $@
 #     $@
 ######$@
       $@@
       $@
 #    #$@
 ##  ##$@
 # ## #$@
 #    #$@
 #    #$@
 #    #$@
       $@@
       $@
 #    #$@
 ##   #$@
 # #  #$@
 #  # #$@
 #   ##$@
 #    #$@
       $@@
       $@
  #### $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
       $@
 ##### $@
 #    #$@
 #    #$@
 ##### $@
 #     $@
 #     $@
       $@@
       $@
  #### $@
 #    #$@
 #    #$@
 #  # #$@
 #   # $@
  ### #$@
       $@@
       $@
 ##### $@
 #    #$@
 #    #$@
 ##### $@
 #   # $@
 #    #$@
       $@@
       $@
  #### $@
 #     $@
  #### $@
      #$@
 #    #$@
  #### $@
       $@@
      $@
 #####$@
   #  $@
   #  $@
   #  $@
   #  $@
   #  $@
      $@@
       $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
  #  # $@
   ##  $@
       $@@
       $@
 #    #$@
 #    #$@
 #    #$@
 # ## #$@
 ##  ##$@
 #    #$@
       $@@
       $@
 #    #$@
  #  # $@
   ##  $@
   ##  $@
  #  # $@
 #    #$@
       $@@
      $@
 #   #$@
  # # $@
   #  $@
   #  $@
   #  $@
   #  $@
      $@@
       $@
 ######$@
     # $@
    #  $@
   #   $@
  #    $@
 ######$@
       $@@
   ###$@
  #   $@
  #   $@
 ##   $@
  #   $@
  #   $@
   ###$@
      $@@
 #$@
 #$@
 #$@
  $@
 #$@
 #$@
 #$@
  $@@
 ###  $@
    # $@
    # $@
    ##$@
    # $@
    # $@
 ###  $@
      $@@
  ##    $@
 #  #  #$@
     ## $@
        $@
        $@
        $@
        $@
        $@@
 #  #  #$@
   # #  $@
  #   # $@
 #     #$@
 #######$@
 #     #$@
 #     #$@
        $@@
 #     #$@
  ##### $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #     #$@
        $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
       $@
 #    #$@
  #### $@
 #    #$@
 ######$@
 #    #$@
 #    #$@
       $@@
       $@
 #    #$@
  #### $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
       $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #      $@@
160  NO-BREAK SPACE
         $@
         $@
         $@
         $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
169  COPYRIGHT SIGN
 $@
 $@
 $@
 $@
 $@
 $@
 $@
 $@@
176  DEGREE SIGN
         $@
         $@
         $@
         $@
 ########$@
         $@
         $@
         $@@
178  SUPERSCRIPT TWO
    ##   $@
    ##   $@
    ##   $@
    ##   $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
183  MIDDLE DOT
 ##   $@
 ##   $@
 #####$@
 ##   $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 #  #  #$@
   # #  $@
  #   # $@
 #     #$@
 #######$@
 #     #$@
 #     #$@
        $@@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 #     #$@
  ##### $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 #     #$@
        $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
223  LATIN SMALL LETTER SHARP S
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #      $@@
228  LATIN SMALL LETTER A WITH DIAERESIS
       $@
 #    #$@
  #### $@
 #    #$@
 ######$@
 #    #$@
 #    #$@
       $@@
246  LATIN SMALL LETTER O WITH DIAERESIS
       $@
 #    #$@
  #### $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
247  DIVISION SIGN
 #### $@
 #### $@
 #### $@
 #### $@
 #####$@
 #### $@
 #### $@
 #### $@@
252  LATIN SMALL LETTER U WITH DIAERESIS
       $@
 #    #$@
       $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
0x0401  CYRILLIC CAPITAL LETTER IO
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@@
0x0410  CYRILLIC CAPITAL LETTER A
    ####$@
   ## ##$@
  ##  ##$@
 ##   ##$@
 #######$@
 ##   ##$@
 ##   ##$@
        $@@
0x0411  CYRILLIC CAPITAL LETTER BE
 #######$@
 ##     $@
 ##     $@
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
        $@@
0x0412  CYRILLIC CAPITAL LETTER VE
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
        $@@
0x0413  CYRILLIC CAPITAL LETTER GHE
 #######$@
 ##     $@
 ##     $@
 ##     $@
 ##     $@
 ##     $@
 ##     $@
        $@@
0x0414  CYRILLIC CAPITAL LETTER DE
   #### $@
  ## ## $@
  ## ## $@
  ## ## $@
  ## ## $@
 #######$@
 ##   ##$@
        $@@
0x0415  CYRILLIC CAPITAL LETTER IE
 #######$@
 ##     $@
 ##     $@
 ###### $@
 ##     $@
 ##     $@
 #######$@
        $@@
0x0416  CYRILLIC CAPITAL LETTER ZHE
 ## # ##$@
  # # # $@
   ###  $@
   ###  $@
  # # # $@
  # # # $@
 ## # ##$@
        $@@
0x0417  CYRILLIC CAPITAL LETTER ZE
  ##### $@
 ##   ##$@
      ##$@
    ##  $@
      ##$@
 ##   ##$@
  ##### $@
        $@@
0x0418  CYRILLIC CAPITAL LETTER I
 ##   ##$@
 ##  ###$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x0419  CYRILLIC CAPITAL LETTER SHORT I
 ## ## #$@
 ##   ##$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x041A  CYRILLIC CAPITAL LETTER KA
 ##   ##$@
 ##  ## $@
 ## ##  $@
 #####  $@
 ##  ## $@
 ##   ##$@
 ##   ##$@
        $@@
0x041B  CYRILLIC CAPITAL LETTER EL
   #####$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
 ##   ##$@
        $@@
0x041C  CYRILLIC CAPITAL LETTER EM
 ##   ##$@
 ##   ##$@
 ### ###$@
 ## # ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x041D  CYRILLIC CAPITAL LETTER EN
 ##   ##$@
 ##   ##$@
 ##   ##$@
 #######$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x041E  CYRILLIC CAPITAL LETTER O
  ##### $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ##### $@
        $@@
0x041F  CYRILLIC CAPITAL LETTER PE
 #######$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x0420  CYRILLIC CAPITAL LETTER ER
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
 ##     $@
 ##     $@
 ##     $@
        $@@
0x0421  CYRILLIC CAPITAL LETTER ES
  ##### $@
 ##   ##$@
 ##     $@
 ##     $@
 ##     $@
 ##   ##$@
  ##### $@
        $@@
0x0422  CYRILLIC CAPITAL LETTER TE
 ###### $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
        $@@
0x0423  CYRILLIC CAPITAL LETTER U
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
 ##   ##$@
  ##### $@
        $@@
0x0424  CYRILLIC CAPITAL LETTER EF
    #   $@
  ##### $@
 ## # ##$@
 ## # ##$@
 ## # ##$@
  ##### $@
    #   $@
        $@@
0x0425  CYRILLIC CAPITAL LETTER HA
 ##   ##$@
  ## ## $@
   ###  $@
   ###  $@
   ###  $@
  ## ## $@
 ##   ##$@
        $@@
0x0426  CYRILLIC CAPITAL LETTER TSE
 ##  ## $@
 ##  ## $@
 ##  ## $@
 ##  ## $@
 ##  ## $@
 ##  ## $@
 #######$@
       #$@@
0x0427  CYRILLIC CAPITAL LETTER CHE
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
      ##$@
      ##$@
        $@@
0x0428  CYRILLIC CAPITAL LETTER SHA
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
        $@@
0x0429  CYRILLIC CAPITAL LETTER SHCHA
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
       #$@@
0x042A  CYRILLIC CAPITAL LETTER HARD SIGN
 ###    $@
 ###    $@
  ##    $@
  ##### $@
  ##  ##$@
  ##  ##$@
  ##### $@
        $@@
0x042B  CYRILLIC CAPITAL LETTER YERU
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ####  #$@
 ##  # #$@
 ##  # #$@
 ####  #$@
        $@@
0x042C  CYRILLIC CAPITAL LETTER SOFT SIGN
 ##     $@
 ##     $@
 ##     $@
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
        $@@
0x042D  CYRILLIC CAPITAL LETTER E
  ##### $@
 ##   ##$@
      ##$@
   #####$@
      ##$@
 ##   ##$@
  ##### $@
        $@@
0x042E  CYRILLIC CAPITAL LETTER YU
 ##  ## $@
 ## # ##$@
 ## # ##$@
 #### ##$@
 ## # ##$@
 ## # ##$@
 ##  ## $@
        $@@
0x042F  CYRILLIC CAPITAL LETTER YA
   #####$@
  ##  ##$@
  ##  ##$@
   #####$@
   ## ##$@
  ##  ##$@
 ##   ##$@
        $@@
0x0430  CYRILLIC SMALL LETTER A
        $@
        $@
  ####  $@
     ## $@
  ##### $@
 ##  ## $@
  ######$@
        $@@
0x0431  CYRILLIC SMALL LETTER BE
        $@
     ## $@
  ####  $@
 ##     $@
 ###### $@
 ##   ##$@
  ##### $@
        $@@
0x0432  CYRILLIC SMALL LETTER VE
        $@
        $@
 #####  $@
 ##  ## $@
 ###### $@
 ##   ##$@
 ###### $@
        $@@
0x0433  CYRILLIC SMALL LETTER GHE
        $@
        $@
  ##### $@
      ##$@
  ##### $@
 ##     $@
  ######$@
        $@@
0x0434  CYRILLIC SMALL LETTER DE
        $@
   #### $@
      ##$@
   #####$@
  ##  ##$@
 ##   ##$@
  ##### $@
        $@@
0x0435  CYRILLIC SMALL LETTER IE
        $@
        $@
  ##### $@
 ##   ##$@
 ###### $@
 ##     $@
  ##### $@
        $@@
0x0436  CYRILLIC SMALL LETTER ZHE
        $@
        $@
 ## # ##$@
  # # # $@
   ###  $@
  # # # $@
 ## # ##$@
        $@@
0x0437  CYRILLIC SMALL LETTER ZE
        $@
        $@
  ##### $@
 ##   ##$@
    ### $@
 ##   ##$@
  ##### $@
        $@@
0x0438  CYRILLIC SMALL LETTER I
        $@
        $@
 ##   ##$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
        $@@
0x0439  CYRILLIC SMALL LETTER SHORT I
        $@
    ##  $@
 ##   ##$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
        $@@
0x043A  CYRILLIC SMALL LETTER KA
        $@
        $@
 ##   ##$@
 ##  ## $@
 #####  $@
 ##  ## $@
 ##   ##$@
        $@@
0x043B  CYRILLIC SMALL LETTER EL
        $@
        $@
   #####$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
 ##   ##$@
        $@@
0x043C  CYRILLIC SMALL LETTER EM
        $@
        $@
 ##   ##$@
 ### ###$@
 ## # ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x043D  CYRILLIC SMALL LETTER EN
        $@
        $@
 ##   ##$@
 ##   ##$@
 #######$@
 ##   ##$@
 ##   ##$@
        $@@
0x043E  CYRILLIC SMALL LETTER O
        $@
        $@
  ##### $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ##### $@
        $@@
0x043F  CYRILLIC SMALL LETTER PE
        $@
        $@
 ###### $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x0440  CYRILLIC SMALL LETTER ER
        $@
        $@
 ###### $@
 ##   ##$@
 ###### $@
 ##     $@
 ##     $@
        $@@
0x0441  CYRILLIC SMALL LETTER ES
        $@
        $@
  ##### $@
 ##     $@
 ##     $@
 ##     $@
  ##### $@
        $@@
0x0442  CYRILLIC SMALL LETTER TE
        $@
        $@
 ###### $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
        $@@
0x0443  CYRILLIC SMALL LETTER U
        $@
        $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
  ##### $@@
0x0444  CYRILLIC SMALL LETTER EF
        $@
    #   $@
  ##### $@
 ## # ##$@
 ## # ##$@
  ##### $@
    #   $@
        $@@
0x0445  CYRILLIC SMALL LETTER HA
        $@
        $@
 ##   ##$@
  ## ## $@
   ###  $@
  ## ## $@
 ##   ##$@
        $@@
0x0446  CYRILLIC SMALL LETTER TSE
        $@
        $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##  ## $@
  ### ##$@
       #$@@
0x0447  CYRILLIC SMALL LETTER CHE
        $@
        $@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
      ##$@
        $@@
0x0448  CYRILLIC SMALL LETTER SHA
        $@
        $@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
        $@@
0x0449  CYRILLIC SMALL LETTER SHCHA
        $@
        $@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
       #$@@
0x044A  CYRILLIC SMALL LETTER HARD SIGN
        $@
        $@
 ###    $@
  ##    $@
  ##### $@
  ##  ##$@
  ##### $@
        $@@
0x044B  CYRILLIC SMALL LETTER YERU
        $@
        $@
 ##   ##$@
 ##   ##$@
 ####  #$@
 ##  # #$@
 ####  #$@
        $@@
0x044C  CYRILLIC SMALL LETTER SOFT SIGN
        $@
        $@
 ##     $@
 ##     $@
 ###### $@
 ##   ##$@
 ###### $@
        $@@
0x044D  CYRILLIC SMALL LETTER E
        $@
        $@
 ###### $@
      ##$@
   #####$@
      ##$@
 ###### $@
        $@@
0x044E  CYRILLIC SMALL LETTER YU
        $@
        $@
 #  ### $@
 # ## ##$@
 #### ##$@
 # ## ##$@
 #  ### $@
        $@@
0x044F  CYRILLIC SMALL LETTER YA
        $@
        $@
   #####$@
  ##  ##$@
   #####$@
  ##  ##$@
 ##   ##$@
        $@@
0x0451  CYRILLIC SMALL LETTER IO
         $@
         $@
 ########$@
         $@
 #### ###$@
   ## ## $@
   ## ## $@
   ## ## $@@
0x2219  BULLET OPERATOR
   ## ##$@
   ## ##$@
   ## ##$@
   ## ##$@
 #######$@
        $@
        $@
        $@@
0x221A  SQUARE ROOT
    ## $@
    ## $@
 ##### $@
    ## $@
 ##### $@
       $@
       $@
       $@@
0x2248  ALMOST EQUAL TO
       $@
       $@
       $@
       $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x2264  LESS-THAN OR EQUAL TO
 ##   $@
 ##   $@
 ##   $@
 ##   $@
 #####$@
      $@
      $@
      $@@
0x2265  GREATER-THAN OR EQUAL TO
    ##   $@
    ##   $@
    ##   $@
    ##   $@
 ########$@
         $@
         $@
         $@@
0x2320  TOP HALF INTEGRAL
        $@
        $@
 #######$@
      ##$@
 #### ##$@
   ## ##$@
   ## ##$@
   ## ##$@@
0x2321  BOTTOM HALF INTEGRAL
 ##   $@
 ##   $@
 ##   $@
 ##   $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
0x2500  BOX DRAWINGS LIGHT HORIZONTAL
   ##  $@
       $@
   ##  $@
  ##   $@
 ##    $@
 ##  ##$@
  #### $@
       $@@
0x2502  BOX DRAWINGS LIGHT VERTICAL
       $@
       $@
       $@
 ######$@
 ##    $@
 ##    $@
       $@
       $@@
0x250C  BOX DRAWINGS LIGHT DOWN AND RIGHT
       $@
       $@
       $@
 ######$@
     ##$@
     ##$@
       $@
       $@@
0x2510  BOX DRAWINGS LIGHT DOWN AND LEFT
 ##    ##$@
 ##   ## $@
 ##  ##  $@
 ## #### $@
   ##  ##$@
  ##  ## $@
 ##  ##  $@
     ####$@@
0x2514  BOX DRAWINGS LIGHT UP AND RIGHT
 ##    ##$@
 ##   ## $@
 ##  ##  $@
 ## ## ##$@
   ## ###$@
  ## ####$@
 ##  ####$@
       ##$@@
0x2518  BOX DRAWINGS LIGHT UP AND LEFT
 ## $@
 ## $@
    $@
 ## $@
 ## $@
 ## $@
 ## $@
    $@@
0x251C  BOX DRAWINGS LIGHT VERTICAL AND RIGHT
         $@
   ##  ##$@
  ##  ## $@
 ##  ##  $@
  ##  ## $@
   ##  ##$@
         $@
         $@@
0x2524  BOX DRAWINGS LIGHT VERTICAL AND LEFT
         $@
 ##  ##  $@
  ##  ## $@
   ##  ##$@
  ##  ## $@
 ##  ##  $@
         $@
         $@@
0x252C  BOX DRAWINGS LIGHT DOWN AND HORIZONTAL
  # #$@
 # # $@
  # #$@
 # # $@
  # #$@
 # # $@
  # #$@
 # # $@@
0x2534  BOX DRAWINGS LIGHT UP AND HORIZONTAL
  # # # #$@
 # # # # $@
  # # # #$@
 # # # # $@
  # # # #$@
 # # # # $@
  # # # #$@
 # # # # $@@
0x253C  BOX DRAWINGS LIGHT VERTICAL AND HORIZONTAL
 ## ## ##$@
  ### ###$@
 ## ## ##$@
 ### ### $@
 ## ## ##$@
  ### ###$@
 ## ## ##$@
 ### ### $@@
0x2550  BOX DRAWINGS DOUBLE HORIZONTAL
 ## ## $@
 ## ## $@
 ## ###$@
 ##    $@
 ######$@
       $@
       $@
       $@@
0x2551  BOX DRAWINGS DOUBLE VERTICAL
       $@
       $@
 ######$@
 ##    $@
 ## ###$@
 ## ## $@
 ## ## $@
 ## ## $@@
0x2552  BOX DRAWINGS DOWN SINGLE AND RIGHT DOUBLE
   ## ## $@
   ## ## $@
 #### ###$@
         $@
 ########$@
         $@
         $@
         $@@
0x2553  BOX DRAWINGS DOWN DOUBLE AND RIGHT SINGLE
 #### $@
 #### $@
 #####$@
 ##   $@
 #####$@
 #### $@
 #### $@
 #### $@@
0x2554  BOX DRAWINGS DOUBLE DOWN AND RIGHT
         $@
         $@
 ########$@
         $@
 ########$@
         $@
         $@
         $@@
0x2555  BOX DRAWINGS DOWN SINGLE AND LEFT DOUBLE
   #### $@
   #### $@
 #######$@
        $@
 #######$@
   #### $@
   #### $@
   #### $@@
0x2556  BOX DRAWINGS DOWN DOUBLE AND LEFT SINGLE
    ##   $@
    ##   $@
 ########$@
         $@
 ########$@
         $@
         $@
         $@@
0x2557  BOX DRAWINGS DOUBLE DOWN AND LEFT
   ## ## $@
   ## ## $@
   ## ## $@
   ## ## $@
 ########$@
         $@
         $@
         $@@
0x2558  BOX DRAWINGS UP SINGLE AND RIGHT DOUBLE
         $@
         $@
 ########$@
         $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
0x2559  BOX DRAWINGS UP DOUBLE AND RIGHT SINGLE
         $@
         $@
         $@
         $@
 ########$@
   ## ## $@
   ## ## $@
   ## ## $@@
0x255A  BOX DRAWINGS DOUBLE UP AND RIGHT
 ## ## $@
 ## ## $@
 ## ## $@
 ## ## $@
 ######$@
       $@
       $@
       $@@
0x255B  BOX DRAWINGS UP SINGLE AND LEFT DOUBLE
 ##   $@
 ##   $@
 #####$@
 ##   $@
 #####$@
      $@
      $@
      $@@
0x255C  BOX DRAWINGS UP DOUBLE AND LEFT SINGLE
      $@
      $@
 #####$@
 ##   $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
0x255D  BOX DRAWINGS DOUBLE UP AND LEFT
       $@
       $@
       $@
       $@
 ######$@
 ## ## $@
 ## ## $@
 ## ## $@@
0x255E  BOX DRAWINGS VERTICAL SINGLE AND RIGHT DOUBLE
   ## ## $@
   ## ## $@
   ## ## $@
   ## ## $@
 ########$@
   ## ## $@
   ## ## $@
   ## ## $@@
0x255F  BOX DRAWINGS VERTICAL DOUBLE AND RIGHT SINGLE
    ##   $@
    ##   $@
 ########$@
    ##   $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
0x2560  BOX DRAWINGS DOUBLE VERTICAL AND RIGHT
    ## $@
    ## $@
    ## $@
    ## $@
 ##### $@
       $@
       $@
       $@@
0x2561  BOX DRAWINGS VERTICAL SINGLE AND LEFT DOUBLE
      $@
      $@
      $@
      $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
0x2562  BOX DRAWINGS VERTICAL DOUBLE AND LEFT SINGLE
         $@
         $@
         $@
         $@
 ########$@
 ########$@
 ########$@
 ########$@@
0x2563  BOX DRAWINGS DOUBLE VERTICAL AND LEFT
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@@
0x2564  BOX DRAWINGS DOWN SINGLE AND HORIZONTAL DOUBLE
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@@
0x2565  BOX DRAWINGS DOWN DOUBLE AND HORIZONTAL SINGLE
 ########$@
 ########$@
 ########$@
 ########$@
         $@
         $@
         $@
         $@@
0x2566  BOX DRAWINGS DOUBLE DOWN AND HORIZONTAL
  ###  $@
 ## ## $@
 ## ## $@
  ###  $@
       $@
       $@
       $@
       $@@
0x2567  BOX DRAWINGS UP SINGLE AND HORIZONTAL DOUBLE
    $@
    $@
    $@
 ## $@
 ## $@
    $@
    $@
    $@@
0x2568  BOX DRAWINGS UP DOUBLE AND HORIZONTAL SINGLE
    $@
    $@
    $@
    $@
 ## $@
    $@
    $@
    $@@
0x2569  BOX DRAWINGS DOUBLE UP AND HORIZONTAL
     ####$@
     ##  $@
     ##  $@
     ##  $@
 ### ##  $@
  ## ##  $@
   ####  $@
    ###  $@@
0x256A  BOX DRAWINGS VERTICAL SINGLE AND HORIZONTAL DOUBLE
 ####  $@
 ## ## $@
 ## ## $@
 ## ## $@
 ## ## $@
       $@
       $@
       $@@
0x256B  BOX DRAWINGS VERTICAL DOUBLE AND HORIZONTAL SINGLE
 ###  $@
   ## $@
  ##  $@
 ##   $@
 #### $@
      $@
      $@
      $@@
0x256C  BOX DRAWINGS DOUBLE VERTICAL AND HORIZONTAL
      $@
      $@
 #### $@
 #### $@
 #### $@
 #### $@
      $@
      $@@
0x2580  UPPER HALF BLOCK
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@@
0x2584  LOWER HALF BLOCK
    ## $@
    ## $@
    ## $@
    ## $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x2588  FULL BLOCK
    ## $@
    ## $@
 ##### $@
    ## $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x258C  LEFT HALF BLOCK
   ####$@
   ####$@
   ####$@
   ####$@
 ######$@
   ####$@
   ####$@
   ####$@@
0x2590  RIGHT HALF BLOCK
        $@
        $@
        $@
        $@
 #######$@
   ## ##$@
   ## ##$@
   ## ##$@@
0x2591  LIGHT SHADE
       $@
       $@
 ##### $@
    ## $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x2592  MEDIUM SHADE
   ####$@
   ####$@
 ######$@
     ##$@
 ######$@
   ####$@
   ####$@
   ####$@@
0x2593  DARK SHADE
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@@
0x25A0  BLACK SQUARE
   ## ##$@
   ## ##$@
 #### ##$@
      ##$@
 #######$@
        $@
        $@
        $@@
0x30A2  A
 ##########$@
       ### $@
      #    $@
     #     $@
    #      $@
   #       $@
  #        $@
           $@@
0x30A4  I
       ##$@
     ##  $@
   ## #  $@
 ##   #  $@
      #  $@
      #  $@
      #  $@
         $@@
0x30A6  U
     #     $@
 ##########$@
 #        #$@
        ## $@
      ##   $@
    ##     $@
  ##       $@
           $@@
0x30A8  E
           $@
   ####### $@
      #    $@
      #    $@
      #    $@
      #    $@
 ##########$@
           $@@
0x30AA  O
        #  $@
 ##########$@
       ##  $@
     ## #  $@
   ##   #  $@
 ##    ##  $@
        #  $@
           $@@
0x30AB  KA
      #    $@
 ##########$@
     #    #$@
     #    #$@
    #     #$@
   #   # # $@
  #     #  $@
           $@@
0x30AD  KI
 # #    $@
  #   # $@
 # # #  $@
    #   $@
   # #  $@
  #   # $@
       #$@
        $@@
0x30AF  KU
    #      $@
   ########$@
  #       #$@
 #      ## $@
      ##   $@
    ##     $@
  ##       $@
           $@@
0x30B1  KE
    #      $@
   ########$@
  #    #   $@
 #    #    $@
     #     $@
    #      $@
   #       $@
           $@@
0x30B3  KO
           $@
 ##########$@
          #$@
          #$@
          #$@
          #$@
 ######### $@
           $@@
0x30B5  SA
   #    #  $@
 ##########$@
   #    #  $@
        #  $@
       #   $@
      #    $@
    #      $@
           $@@
0x30B7  SI (SHI)
   #       #$@
 #  #     # $@
  #      #  $@
       ##   $@
     ##     $@
   ##       $@
 ##         $@
            $@@
0x30B9  SU
 ########$@
        #$@
       # $@
     ##  $@
   ## #  $@
  ##   # $@
 #      #$@
         $@@
0x30BB  SE
   #       $@
   #       $@
 ##########$@
   #     # $@
   #       $@
   #       $@
    ###### $@
           $@@
0x30BD  SO
 #       #$@
 #       #$@
        # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
0x30BF  TA
    #     $@
   #######$@
  #     # $@
 # #   #  $@
    ###   $@
   ##     $@
 ##       $@
          $@@
0x30C1  TI (CHI)
        ## $@
  ######   $@
      #    $@
 ##########$@
      #    $@
      #    $@
    ##     $@
           $@@
0x30C4  TU (TSU)
 # #     #$@
 # #     #$@
        # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
0x30C6  TE
   ######  $@
           $@
 ##########$@
      #    $@
      #    $@
     #     $@
   ##      $@
           $@@
0x30C8  TO
 #   $@
 #   $@
 ##  $@
 # # $@
 #  #$@
 #   $@
 #   $@
     $@@
0x30CA  NA
      #    $@
 ##########$@
      #    $@
      #    $@
     #     $@
    #      $@
  ##       $@
           $@@
0x30CB  NI
           $@
           $@
   ######  $@
           $@
           $@
 ##########$@
           $@
           $@@
0x30CC  NU
 ##########$@
          #$@
    #    # $@
     # ##  $@
     ##    $@
   ##  #   $@
 ##     #  $@
           $@@
0x30CD  NE
      #    $@
 ##########$@
         # $@
      ###  $@
   ######  $@
 ##   #  ##$@
      #    $@
           $@@
0x30CE  NO
         #$@
         #$@
        # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
0x30CF  HA
          $@
          $@
    #  #  $@
   #    # $@
  #      #$@
 #        $@
          $@
          $@@
0x30D2  HI
 #       $@
 #   ### $@
 ####    $@
 #       $@
 #       $@
 #       $@
  #######$@
         $@@
0x30D5  HU (FU)
 ########$@
        #$@
        #$@
       # $@
     ##  $@
   ##    $@
 ##      $@
         $@@
0x30D8  HE
           $@
           $@
   ##      $@
  #  ##    $@
 #     ##  $@
         ##$@
           $@
           $@@
0x30DB  HO
      #    $@
 ##########$@
      #    $@
   #  # #  $@
  #   #  # $@
 #   ##   #$@
      #    $@
           $@@
0x30DE  MA
           $@
 ##########$@
         # $@
        #  $@
     # #   $@
      #    $@
       #   $@
           $@@
0x30DF  MI
 ####  $@
     ##$@
 ###   $@
    ###$@
       $@
 ###   $@
    ###$@
       $@@
0x30E0  MU
      #    $@
     #     $@
    #      $@
   #       $@
  #     #  $@
 ######### $@
          #$@
           $@@
0x30E1  ME
         #$@
        # $@
   #   #  $@
    # #   $@
     #    $@
   ## #   $@
 ##    #  $@
          $@@
0x30E2  MO
   ######  $@
     #     $@
 ##########$@
     #     $@
     #     $@
     #     $@
      #### $@
           $@@
0x30E4  YA
 #     ##  $@
  #  ## #  $@
  ###      $@
 #  #      $@
     #     $@
      #    $@
       #   $@
           $@@
0x30E6  YU
           $@
   ######  $@
        #  $@
        #  $@
        #  $@
 ##########$@
           $@
           $@@
0x30E8  YO
           $@
   ######  $@
       #   $@
      #    $@
      #    $@
 ##########$@
           $@
           $@@
0x30E9  RA
   ######  $@
           $@
 ##########$@
 #        #$@
        ## $@
      ##   $@
    ##     $@
           $@@
0x30EA  RI
 #   #$@
 #   #$@
 #   #$@
 #   #$@
    # $@
   #  $@
 ##   $@
      $@@
0x30EB  RU
    # #    $@
    # #    $@
    # #    $@
    # #   #$@
   #  #  # $@
  #   # #  $@
 #    ##   $@
           $@@
0x30EC  RE
 #       $@
 #       $@
 #       $@
 #     ##$@
 #   ##  $@
 # ##    $@
 ##      $@
         $@@
0x30ED  RO
          $@
 #########$@
 #       #$@
 #       #$@
 #       #$@
 #########$@
          $@
          $@@
0x30EF  WA
 ##########$@
 #        #$@
         # $@
        #  $@
       #   $@
     ##    $@
   ##      $@
           $@@
0x30F0  WI
      #    $@
   ####### $@
    # #    $@
    # #    $@
 ##########$@
      #    $@
      #    $@
           $@@
0x30F1  WE
 #########$@
         #$@
         #$@
 ######## $@
        # $@
        # $@
 ######## $@
          $@@
0x30F2  WO
 ##########$@
          #$@
         # $@
 ########  $@
     ##    $@
   ##      $@
 ##        $@
           $@@
0x30F3  N
         #$@
 #       #$@
  #     # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
-0x0004  KATAMAP
                                                    @
a-A i-B u-C e-D o-E ka-F ki-G ku-H ke-I ko-J        @
sa-K shi-L su-M se-N so-O ta-P chi-Q tsu-R te-S to-T@
na-U ni-V nu-W ne-X no-Y ha-Z hi-a fu-b he-c ho-d   @
ma-e mi-f mu-g me-h mo-i ya-j yu-k we-l yo-m        @
ra-n ri-o ru-p re-q ro-r wa-s wi-t wo-u             @
n-v                                                 @
                                                    @@
-0x0006  MOSCOWMAP
a-a, b-b, v-v, g-g, d-d, e-e, zh-j, z-z, i-i@
short i->, k-k, l-l, m-m, n-n, o-o, p-p, r-r@
s-s, t-t, u-u, f-f, kh-h, ts-q, ch-c, sh-w  @
shch-x, hard-\\, yeru-|, soft-/, reverse e-~ @
yu-\`, ya-y                                  @
Capitals use Latin capital letters, except: @
Reverse E-<, Yu-@                           @
No caps for short i, hard, yeru, soft.      @@
`),nl.parseFont(`Small`,`flf2a$ 5 4 13 15 11 0 22415
Small by Glenn Chappell 4/93 -- based on Standard
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Updated 2026.11.19 by Kkkermit. Added characters: ‘ ’ “ ” – — … • €
 $@
 $@
 $@
 $@
 $@@
  _ @
 | |@
 |_|@
 (_)@
    @@
  _ _ @
 ( | )@
  V V @
   $  @
      @@
    _ _   @
  _| | |_ @
 |_  .  _|@
 |_     _|@
   |_|_|  @@
     @
  ||_@
 (_-<@
 / _/@
  || @@
  _  __ @
 (_)/ / @
   / /_ @
  /_/(_)@
        @@
  __     @
 / _|___ @
 > _|_ _|@
 \\_____| @
         @@
  _ @
 ( )@
 |/ @
  $ @
    @@
   __@
  / /@
 | | @
 | | @
  \\_\\@@
 __  @
 \\ \\ @
  | |@
  | |@
 /_/ @@
     @
 _/\\_@
 >  <@
  \\/ @
     @@
    _   @
  _| |_ @
 |_   _|@
   |_|  @
        @@
    @
    @
  _ @
 ( )@
 |/ @@
      @
  ___ @
 |___|@
   $  @
      @@
    @
    @
  _ @
 (_)@
    @@
    __@
   / /@
  / / @
 /_/  @
      @@
   __  @
  /  \\ @
 | () |@
  \\__/ @
       @@
  _ @
 / |@
 | |@
 |_|@
    @@
  ___ @
 |_  )@
  / / @
 /___|@
      @@
  ____@
 |__ /@
  |_ \\@
 |___/@
      @@
  _ _  @
 | | | @
 |_  _|@
   |_| @
       @@
  ___ @
 | __|@
 |__ \\@
 |___/@
      @@
   __ @
  / / @
 / _ \\@
 \\___/@
      @@
  ____ @
 |__  |@
   / / @
  /_/  @
       @@
  ___ @
 ( _ )@
 / _ \\@
 \\___/@
      @@
  ___ @
 / _ \\@
 \\_, /@
  /_/ @
      @@
  _ @
 (_)@
  _ @
 (_)@
    @@
  _ @
 (_)@
  _ @
 ( )@
 |/ @@
   __@
  / /@
 < < @
  \\_\\@
     @@
      @
  ___ @
 |___|@
 |___|@
      @@
 __  @
 \\ \\ @
  > >@
 /_/ @
     @@
  ___ @
 |__ \\@
   /_/@
  (_) @
      @@
   ____  @
  / __ \\ @
 / / _\` |@
 \\ \\__,_|@
  \\____/ @@
    _   @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
  ___ @
 | _ )@
 | _ \\@
 |___/@
      @@
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
  ___  @
 |   \\ @
 | |) |@
 |___/ @
       @@
  ___ @
 | __|@
 | _| @
 |___|@
      @@
  ___ @
 | __|@
 | _| @
 |_|  @
      @@
   ___ @
  / __|@
 | (_ |@
  \\___|@
       @@
  _  _ @
 | || |@
 | __ |@
 |_||_|@
       @@
  ___ @
 |_ _|@
  | | @
 |___|@
      @@
     _ @
  _ | |@
 | || |@
  \\__/ @
       @@
  _  __@
 | |/ /@
 | ' < @
 |_|\\_\\@
       @@
  _    @
 | |   @
 | |__ @
 |____|@
       @@
  __  __ @
 |  \\/  |@
 | |\\/| |@
 |_|  |_|@
         @@
  _  _ @
 | \\| |@
 | .\` |@
 |_|\\_|@
       @@
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
  ___ @
 | _ \\@
 |  _/@
 |_|  @
      @@
   ___  @
  / _ \\ @
 | (_) |@
  \\__\\_\\@
        @@
  ___ @
 | _ \\@
 |   /@
 |_|_\\@
      @@
  ___ @
 / __|@
 \\__ \\@
 |___/@
      @@
  _____ @
 |_   _|@
   | |  @
   |_|  @
        @@
  _   _ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
 __   __@
 \\ \\ / /@
  \\ V / @
   \\_/  @
        @@
 __      __@
 \\ \\    / /@
  \\ \\/\\/ / @
   \\_/\\_/  @
           @@
 __  __@
 \\ \\/ /@
  >  < @
 /_/\\_\\@
       @@
 __   __@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
  ____@
 |_  /@
  / / @
 /___|@
      @@
  __ @
 | _|@
 | | @
 | | @
 |__|@@
 __   @
 \\ \\  @
  \\ \\ @
   \\_\\@
      @@
  __ @
 |_ |@
  | |@
  | |@
 |__|@@
  /\\ @
 |/\\|@
   $ @
   $ @
     @@
      @
      @
      @
  ___ @
 |___|@@
  _ @
 ( )@
  \\|@
  $ @
    @@
       @
  __ _ @
 / _\` |@
 \\__,_|@
       @@
  _    @
 | |__ @
 | '_ \\@
 |_.__/@
       @@
     @
  __ @
 / _|@
 \\__|@
     @@
     _ @
  __| |@
 / _\` |@
 \\__,_|@
       @@
      @
  ___ @
 / -_)@
 \\___|@
      @@
   __ @
  / _|@
 |  _|@
 |_|  @
      @@
       @
  __ _ @
 / _\` |@
 \\__, |@
 |___/ @@
  _    @
 | |_  @
 | ' \\ @
 |_||_|@
       @@
  _ @
 (_)@
 | |@
 |_|@
    @@
    _ @
   (_)@
   | |@
  _/ |@
 |__/ @@
  _   @
 | |__@
 | / /@
 |_\\_\\@
      @@
  _ @
 | |@
 | |@
 |_|@
    @@
        @
  _ __  @
 | '  \\ @
 |_|_|_|@
        @@
       @
  _ _  @
 | ' \\ @
 |_||_|@
       @@
      @
  ___ @
 / _ \\@
 \\___/@
      @@
       @
  _ __ @
 | '_ \\@
 | .__/@
 |_|   @@
       @
  __ _ @
 / _\` |@
 \\__, |@
    |_|@@
      @
  _ _ @
 | '_|@
 |_|  @
      @@
     @
  ___@
 (_-<@
 /__/@
     @@
  _   @
 | |_ @
 |  _|@
  \\__|@
      @@
       @
  _  _ @
 | || |@
  \\_,_|@
       @@
      @
 __ __@
 \\ V /@
  \\_/ @
      @@
         @
 __ __ __@
 \\ V  V /@
  \\_/\\_/ @
         @@
      @
 __ __@
 \\ \\ /@
 /_\\_\\@
      @@
       @
  _  _ @
 | || |@
  \\_, |@
  |__/ @@
     @
  ___@
 |_ /@
 /__|@
     @@
    __@
   / /@
 _| | @
  | | @
   \\_\\@@
  _ @
 | |@
 | |@
 | |@
 |_|@@
 __   @
 \\ \\  @
  | |_@
  | | @
 /_/  @@
  /\\/|@
 |/\\/ @
   $  @
   $  @
      @@
  _  _ @
 (_)(_)@
  /--\\ @
 /_/\\_\\@
       @@
  _  _ @
 (_)(_)@
 / __ \\@
 \\____/@
       @@
  _   _ @
 (_) (_)@
 | |_| |@
  \\___/ @
        @@
  _  _ @
 (_)(_)@
 / _\` |@
 \\__,_|@
       @@
  _   _ @
 (_)_(_)@
  / _ \\ @
  \\___/ @
        @@
  _  _ @
 (_)(_)@
 | || |@
  \\_,_|@
       @@
   ___ @
  / _ \\@
 | |< <@
 | ||_/@
 |_|   @@
160  NO-BREAK SPACE
 $@
 $@
 $@
 $@
 $@@
161  INVERTED EXCLAMATION MARK
  _ @
 (_)@
 | |@
 |_|@
    @@
162  CENT SIGN
     @
  || @
 / _)@
 \\ _)@
  || @@
163  POUND SIGN
    __  @
  _/ _\\ @
 |_ _|_ @
 (_,___|@
        @@
164  CURRENCY SIGN
 /\\_/\\@
 \\ . /@
 / _ \\@
 \\/ \\/@
      @@
165  YEN SIGN
  __ __ @
  \\ V / @
 |__ __|@
 |__ __|@
   |_|  @@
166  BROKEN BAR
  _ @
 | |@
 |_|@
 | |@
 |_|@@
167  SECTION SIGN
    __ @
   / _)@
  /\\ \\ @
  \\ \\/ @
 (__/  @@
168  DIAERESIS
  _  _ @
 (_)(_)@
  $  $ @
  $  $ @
       @@
169  COPYRIGHT SIGN
   ____  @
  / __ \\ @
 / / _| \\@
 \\ \\__| /@
  \\____/ @@
170  FEMININE ORDINAL INDICATOR
  __ _ @
 / _\` |@
 \\__,_|@
 |____|@
       @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   ____@
  / / /@
 < < < @
  \\_\\_\\@
       @@
172  NOT SIGN
  ____ @
 |__  |@
    |_|@
   $   @
       @@
173  SOFT HYPHEN
     @
  __ @
 |__|@
   $ @
     @@
174  REGISTERED SIGN
   ____  @
  / __ \\ @
 / | -) \\@
 \\ ||\\\\ /@
  \\____/ @@
175  MACRON
  ___ @
 |___|@
   $  @
   $  @
      @@
176  DEGREE SIGN
  _ @
 /.\\@
 \\_/@
  $ @
    @@
177  PLUS-MINUS SIGN
    _   @
  _| |_ @
 |_   _|@
  _|_|_ @
 |_____|@@
178  SUPERSCRIPT TWO
  __ @
 |_ )@
 /__|@
   $ @
     @@
179  SUPERSCRIPT THREE
  ___@
 |_ /@
 |__)@
   $ @
     @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
  $ @
    @@
181  MICRO SIGN
       @
  _  _ @
 | || |@
 | .,_|@
 |_|   @@
182  PILCROW SIGN
  ____ @
 /    |@
 \\_ | |@
  |_|_|@
       @@
183  MIDDLE DOT
    @
  _ @
 (_)@
  $ @
    @@
184  CEDILLA
    @
    @
    @
  _ @
 )_)@@
185  SUPERSCRIPT ONE
  _ @
 / |@
 |_|@
  $ @
    @@
186  MASCULINE ORDINAL INDICATOR
  ___ @
 / _ \\@
 \\___/@
 |___|@
      @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 ____  @
 \\ \\ \\ @
  > > >@
 /_/_/ @
       @@
188  VULGAR FRACTION ONE QUARTER
  _  __   @
 / |/ /__ @
 |_/ /_' |@
  /_/  |_|@
          @@
189  VULGAR FRACTION ONE HALF
  _  __  @
 / |/ /_ @
 |_/ /_ )@
  /_//__|@
         @@
190  VULGAR FRACTION THREE QUARTERS
  ___ __   @
 |_ // /__ @
 |__) /_' |@
   /_/  |_|@
           @@
191  INVERTED QUESTION MARK
   _  @
  (_) @
 / /_ @
 \\___|@
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
  __   @
  \\_\\  @
  /--\\ @
 /_/\\_\\@
       @@
193  LATIN CAPITAL LETTER A WITH ACUTE
    __ @
   /_/ @
  /--\\ @
 /_/\\_\\@
       @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   /\\  @
  |/\\| @
  /--\\ @
 /_/\\_\\@
       @@
195  LATIN CAPITAL LETTER A WITH TILDE
   /\\/|@
  |/\\/ @
  /--\\ @
 /_/\\_\\@
       @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  _  _ @
 (_)(_)@
  /--\\ @
 /_/\\_\\@
       @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   __  @
  (()) @
  /--\\ @
 /_/\\_\\@
       @@
198  LATIN CAPITAL LETTER AE
    ____ @
   /, __|@
  / _ _| @
 /_/|___|@
         @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ___ @
  / __|@
 | (__ @
  \\___|@
   )_) @@
200  LATIN CAPITAL LETTER E WITH GRAVE
  __ @
  \\_\\@
 | -<@
 |__<@
     @@
201  LATIN CAPITAL LETTER E WITH ACUTE
   __@
  /_/@
 | -<@
 |__<@
     @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
  /\\ @
 |/\\|@
 | -<@
 |__<@
     @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
  _  _ @
 (_)(_)@
  | -< @
  |__< @
       @@
204  LATIN CAPITAL LETTER I WITH GRAVE
  __  @
  \\_\\ @
 |_ _|@
 |___|@
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   __ @
  /_/ @
 |_ _|@
 |___|@
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 |_ _|@
 |___|@
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  |_ _| @
  |___| @
        @@
208  LATIN CAPITAL LETTER ETH
   ____  @
  | __ \\ @
 |_ _|) |@
  |____/ @
         @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/|@
  |/\\/ @
 | \\| |@
 |_|\\_|@
       @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  __   @
  \\_\\_ @
 / __ \\@
 \\____/@
       @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    __ @
  _/_/ @
 / __ \\@
 \\____/@
       @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 / __ \\@
 \\____/@
       @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/|@
  |/\\/ @
 / __ \\@
 \\____/@
       @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  _  _ @
 (_)(_)@
 / __ \\@
 \\____/@
       @@
215  MULTIPLICATION SIGN
     @
 /\\/\\@
 >  <@
 \\/\\/@
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   ____  @
  / _//\\ @
 | (//) |@
  \\//__/ @
         @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | |_| |@
  \\___/ @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | |_| |@
  \\___/ @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | |_| |@
  \\___/ @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | |_| |@
  \\___/ @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
   __ @
 _/_/_@
 \\ V /@
  |_| @
      @@
222  LATIN CAPITAL LETTER THORN
  _   @
 | |_ @
 | -_)@
 |_|  @
      @@
223  LATIN SMALL LETTER SHARP S
   ___ @
  / _ \\@
 | |< <@
 | ||_/@
 |_|   @@
224  LATIN SMALL LETTER A WITH GRAVE
  __   @
  \\_\\_ @
 / _\` |@
 \\__,_|@
       @@
225  LATIN SMALL LETTER A WITH ACUTE
    __ @
  _/_/ @
 / _\` |@
 \\__,_|@
       @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 / _\` |@
 \\__,_|@
       @@
227  LATIN SMALL LETTER A WITH TILDE
   /\\/|@
  |/\\/ @
 / _\` |@
 \\__,_|@
       @@
228  LATIN SMALL LETTER A WITH DIAERESIS
  _  _ @
 (_)(_)@
 / _\` |@
 \\__,_|@
       @@
229  LATIN SMALL LETTER A WITH RING ABOVE
   __  @
  (()) @
 / _\` |@
 \\__,_|@
       @@
230  LATIN SMALL LETTER AE
         @
  __ ___ @
 / _\` -_)@
 \\__,___|@
         @@
231  LATIN SMALL LETTER C WITH CEDILLA
     @
  __ @
 / _|@
 \\__|@
  )_)@@
232  LATIN SMALL LETTER E WITH GRAVE
  __  @
  \\_\\ @
 / -_)@
 \\___|@
      @@
233  LATIN SMALL LETTER E WITH ACUTE
   __ @
  /_/ @
 / -_)@
 \\___|@
      @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 / -_)@
 \\___|@
      @@
235  LATIN SMALL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / -_) @
  \\___| @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 __ @
 \\_\\@
 | |@
 |_|@
    @@
237  LATIN SMALL LETTER I WITH ACUTE
  __@
 /_/@
 | |@
 |_|@
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
  | | @
  |_| @
      @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
   | |  @
   |_|  @
        @@
240  LATIN SMALL LETTER ETH
  \\\\/\\ @
  \\/\\\\ @
 / _\` |@
 \\___/ @
       @@
241  LATIN SMALL LETTER N WITH TILDE
  /\\/| @
 |/\\/  @
 | ' \\ @
 |_||_|@
       @@
242  LATIN SMALL LETTER O WITH GRAVE
  __  @
  \\_\\ @
 / _ \\@
 \\___/@
      @@
243  LATIN SMALL LETTER O WITH ACUTE
   __ @
  /_/ @
 / _ \\@
 \\___/@
      @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 / _ \\@
 \\___/@
      @@
245  LATIN SMALL LETTER O WITH TILDE
  /\\/|@
 |/\\/ @
 / _ \\@
 \\___/@
      @@
246  LATIN SMALL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
  \\___/ @
        @@
247  DIVISION SIGN
   _  @
  (_) @
 |___|@
  (_) @
      @@
248  LATIN SMALL LETTER O WITH STROKE
      @
  ___ @
 / //\\@
 \\//_/@
      @@
249  LATIN SMALL LETTER U WITH GRAVE
  __   @
  \\_\\_ @
 | || |@
  \\_,_|@
       @@
250  LATIN SMALL LETTER U WITH ACUTE
    __ @
  _/_/ @
 | || |@
  \\_,_|@
       @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 | || |@
  \\_,_|@
       @@
252  LATIN SMALL LETTER U WITH DIAERESIS
  _  _ @
 (_)(_)@
 | || |@
  \\_,_|@
       @@
253  LATIN SMALL LETTER Y WITH ACUTE
    __ @
  _/_/ @
 | || |@
  \\_, |@
  |__/ @@
254  LATIN SMALL LETTER THORN
  _    @
 | |__ @
 | '_ \\@
 | .__/@
 |_|   @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
  _  _ @
 (_)(_)@
 | || |@
  \\_, |@
  |__/ @@
0x2013  EN DASH
        @
  _____ @
 |_____|@
    $   @
        @@
0x2014  EM DASH
           @
  ________ @
 |________|@
      $    @
           @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
  $ @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
  $ @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
      @
  /|/|@
 (_|_)@
   $  @
      @@
0x201D  RIGHT DOUBLE QUOTATION MARK
  _ _ @
 ( | )@
 |/|/ @
   $  @
      @@
0x2022  BULLET
     @
  __ @
 (__)@
  $  @
     @@
0x2026  HORIZONTAL ELLIPSIS
        @
        @
  _ _ _ @
 (_|_|_)@
        @@
0x20AC  EURO SIGN
     ___ @
 ___/ __|@
 __| (__ @
    \\___|@
         @@
`);var rl={name:`figlet`,description:`Convert text to ASCII art`,execute:(e,t)=>{let n=new D(e),r;if(n.hasFlag(`help`))return{output:`Usage: figlet [options] <text>

Convert text into ASCII art banners using various fonts.

Options:
  -f <font>    Specify font (standard, slant, banner, small)
  -c           Center the output
  -l           Left-align the output (default)
  -r           Right-align the output
  --help       Display this help message

Examples:
  figlet "Hello"              Show "Hello" in ASCII art
  figlet -f banner "World"    Use banner font
  figlet -c "Centered"        Center the output
  echo "Hello" | figlet       Use piped input

Available fonts:
  standard   - Default font (recommended)
  slant      - Slanted/italicized style
  banner     - Large banner style
  small      - Compact font`};if(t)r=t.trim();else if(n.positionalCount>0)r=n.getAllPositionals().join(` `);else return{output:`figlet: missing text argument
Try 'figlet --help' for more information.`,error:!0};let i=n.getFlag(`f`),a=typeof i==`string`?i:`Standard`,o=a.charAt(0).toUpperCase()+a.slice(1).toLowerCase(),s=`default`;n.hasFlag(`c`)?s=`full`:n.hasFlag(`r`)&&(s=`fitted`);try{return{output:nl.textSync(r,{font:o,horizontalLayout:s})}}catch(e){return e instanceof Error?e.message.includes(`font`)||e.message.includes(`Font`)||e.message.includes(`FIGlet`)?{output:`figlet: font '${o}' not found or invalid
Available fonts: standard, slant, banner, small`,error:!0}:{output:`figlet: ${e.message}`,error:!0}:{output:`figlet: unknown error occurred`,error:!0}}}},il=[`#ff6b35`,`#ff8c42`,`#ffaa4f`,`#ffc85c`,`#e6e669`,`#c4e676`,`#9fe683`,`#7ae690`,`#5ad69d`,`#3ac6aa`,`#1bb6b7`,`#00a6c4`,`#0096d1`,`#0086de`];function al(e,t,n,r){let i=e/n+t*r;return il[Math.floor(Math.abs(i))%il.length]}function ol(e,t,n){let r=0,i=0,a=``,o=!1,s=!1,c=``;for(let l of e)if(l===`<`)o=!0,a+=l;else if(l===`>`)o=!1,a+=l;else if(o)a+=l;else if(l===`&`)s=!0,c=l;else if(s){if(c+=l,l===`;`){s=!1;let e=al(i++,r,t,n);a+=`<span style="color: ${e}">${c}</span>`,c=``}}else if(l===`
`)a+=l,r++,i=0;else if(l===` `||l===`	`)a+=l;else{let e=al(i++,r,t,n);a+=`<span style="color: ${e}">${l}</span>`}return a}var sl={name:`lolcat`,description:`Rainbow-colorize text output`,execute:(e,t)=>{let n=new D(e);if(n.hasFlag(`help`))return{output:`Usage: lolcat [options] [text...]

Rainbow-colorize text output with cycling spectrum colors.

Options:
  --spread <1-10>     Color spread (lower = faster cycling). Default: 3
  --freq <0.1-2.0>    Vertical frequency between lines. Default: 0.3
  --help              Display this help message

Examples:
  lolcat "Hello World"           Colorize text argument
  echo "Rainbow" | lolcat        Colorize piped input
  figlet "Hi" | lolcat           Colorize ASCII art
  lolcat --spread 1 "Fast!"      Faster color cycling
  lolcat --freq 1.0 "Lines"      More variation between lines`};let r=n.getFlag(`spread`),i=3;if(typeof r==`string`){let e=parseFloat(r);if(isNaN(e)||e<1||e>10)return{output:`lolcat: invalid spread '${r}'
Spread must be between 1 and 10.`,error:!0};i=e}let a=n.getFlag(`freq`),o=.3,s;if(typeof a==`string`){let e=parseFloat(a);if(isNaN(e)||e<.1||e>2)return{output:`lolcat: invalid freq '${a}'
Frequency must be between 0.1 and 2.0.`,error:!0};o=e}if(t)s=t;else if(n.positionalCount>0)s=n.getAllPositionals().join(` `);else return{output:`lolcat: missing text input
Try 'lolcat --help' for more information.`,error:!0};return function(e){return/<(div|span|pre)\s+(class|style)=/i.test(e)}(s)?{output:ol(s,i,o),html:!0}:{output:`<pre class="lolcat-output">${function(e,t,n){return e.split(`
`).map((e,r)=>{let i=0;return[...e].map(e=>e===` `||e===`	`?e:`<span style="color: ${al(i++,r,t,n)}">${ca(e)}</span>`).join(``)}).join(`
`)}(s,i,o)}</pre>`,html:!0}}},cl=3600,ll=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ`;function ul(){let e=document.getElementById(`terminal-output`);if(!e)return{cols:80,rows:24};let t=e.getBoundingClientRect(),n=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--terminal-font-size`)||`16`),r=n*.6,i=n*1.5,a=Math.floor(t.width/r),o=Math.floor(t.height/i);return{cols:Math.max(a,20),rows:Math.max(o,10)}}function dl(){return ll[Math.floor(Math.random()*81)]}var fl=`Usage: polartetris [options]

Play Polar Tetris - Tetris on a radial grid. Pieces fall inward along
concentric rings; clear full rings to score. A spawn timer keeps dropping
new pieces, so the board fills from several directions at once.

Options:
  --mute              Start with sound effects muted
  --help              Display this help message

Controls:
  ← / →               Move piece around the ring
  ↑  or  A            Rotate (clockwise / counter-clockwise)
  ↓                   Soft drop
  Space               Hard drop
  O                   Invert the display
  M                   Toggle sound
  Esc / Q / P         Open the in-game menu (Resume / Restart / Quit)

On touch devices, on-screen buttons appear for movement, rotation, and drops.
Your best score is saved between sessions.`;function pl(){return[{type:`info`,text:`Broadcast message from root@${A.domain}:`},{type:`info`,text:`The system is going down for poweroff NOW!`},{type:`ok`,text:`Stopped Session c1 of user ${A.username}`},{type:`ok`,text:`Stopped Target - Graphical Interface`},{type:`ok`,text:`Stopped Code Editor Process`},{type:`ok`,text:`Stopped Docker Container Runtime`},{type:`ok`,text:`Stopped OpenSSH Server`},{type:`failed`,text:`Stopped Bluetooth Service (timeout)`},{type:`ok`,text:`Stopped Network Manager`},{type:`ok`,text:`Stopped D-Bus System Message Bus`},{type:`ok`,text:`Stopped Journal Service`},{type:`ok`,text:`Stopped System Logging Service`},{type:`info`,text:`Sending SIGTERM to remaining processes...`},{type:`info`,text:`Sending SIGKILL to remaining processes...`},{type:`ok`,text:`Unmounted /home`},{type:`ok`,text:`Unmounted /var`},{type:`ok`,text:`Unmounted /tmp`},{type:`info`,text:`All filesystems unmounted.`},{type:`ok`,text:`Reached target - Power-Off`}]}function ml(e){let t=pl(),n=t.map((e,t)=>{let n=t*150;return`<div class="boot-line boot-line-${e.type}" style="animation-delay: ${n}ms;">${e.text.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}</div>`}),r=t.length*150,i=e?`System halted.`:`Power off.`;n.push(`<div class="boot-line boot-line-info" style="animation-delay: ${r}ms;">${i}</div>`);let a=r+500;return n.push(`<div class="boot-overlay" style="animation-delay: ${a}ms;" data-boot-overlay="true"><span class="boot-overlay-text">Screen off</span></div>`),n.join(`
`)}var hl={name:`shutdown`,description:`Display simulated Linux shutdown sequence`,execute:(e,t)=>{let n=new D(e);return n.hasFlag(`help`)?{output:`Usage: shutdown [options]

Display a simulated Linux shutdown sequence with services stopping,
filesystems unmounting, and a power-off screen.

Options:
  --halt     Show "System halted" instead of "Power off"
  --help     Display this help message

Examples:
  shutdown          # Show shutdown with power off
  shutdown --halt   # Show shutdown with system halt

Note: The screen goes black after shutdown. Scroll or type to dismiss.`}:{output:`<div class="boot-sequence shutdown-sequence" data-boot-type="shutdown">
${ml(n.hasFlag(`halt`))}
</div>`,html:!0,clearBefore:!0,fullscreen:!0,fullscreenExitCommand:`boot`,scrollBehavior:`top`}}},gl={name:`reboot`,description:`Display simulated system reboot sequence`,execute:(e,t)=>{let n=new D(e);if(n.hasFlag(`help`))return{output:`Usage: reboot [options]

Display a simulated system reboot sequence combining
shutdown and boot animations.

Options:
  --fast     Show abbreviated sequences
  --help     Display this help message

Examples:
  reboot          # Show full reboot sequence
  reboot --fast   # Show quick reboot sequence

Note: The full sequence takes about 10 seconds. Scroll or type to stop.`};let r=n.hasFlag(`fast`);return{output:`<div class="boot-sequence reboot-sequence" data-boot-type="reboot">
${ml(!1).split(`
`).filter(e=>!e.includes(`data-boot-overlay`)).join(`
`)}
<div class="boot-line boot-line-info" style="animation-delay: 3000ms;">Rebooting...</div>
</div>`,html:!0,clearBefore:!0,fullscreen:!0,scrollBehavior:`top`,scheduledCommand:{command:r?`boot --fast`:`boot`,delayMs:7e3,clearBefore:!0}}}},_l=`polartetris.highScore`;function eu(){try{let e=localStorage.getItem(_l);if(!e)return 0;let t=parseInt(e,10);return Number.isFinite(t)&&t>0?t:0}catch{return 0}}function tu(e){let t=eu();if(e<=t)return t;try{localStorage.setItem(_l,String(e))}catch{}return e}var nu=24,H=30,ru=17,iu={I:{color:`cyan`,orientations:[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[-1,0],[-2,0],[-3,0]],[[0,0],[0,-1],[0,-2],[0,-3]]]},O:{color:`yellow`,orientations:[[[0,0],[0,1],[1,0],[1,1]]]},T:{color:`purple`,orientations:[[[0,0],[0,-1],[0,1],[1,0]],[[0,0],[-1,0],[1,0],[0,1]],[[0,0],[0,-1],[0,1],[-1,0]],[[0,0],[-1,0],[1,0],[0,-1]]]},S:{color:`green`,orientations:[[[0,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[1,-1],[2,-1]]]},Z:{color:`red`,orientations:[[[0,0],[0,1],[1,-1],[1,0]],[[0,0],[1,0],[1,1],[2,1]]]},J:{color:`blue`,orientations:[[[0,0],[1,0],[2,0],[2,-1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[-1,0],[-2,0],[-2,1]],[[0,0],[0,-1],[0,-2],[-1,-2]]]},L:{color:`orange`,orientations:[[[0,0],[1,0],[2,0],[2,1]],[[0,0],[0,1],[0,2],[-1,2]],[[0,0],[-1,0],[-2,0],[-2,-1]],[[0,0],[0,-1],[0,-2],[1,-2]]]}},au=Object.keys(iu),ou=1e3,su=4e3,cu=class{canvas;ctx;colors;sound;random;onStatsChange;onGameOver;size=0;center=0;radiusStep=0;board=[];activePieces=[];currentPieceIndex=0;nextPiece=null;score=0;rowsCleared=0;level=1;dropInterval=ou;currentSpawnInterval=su;lastDropTime=0;resetDropClock=!0;spawnTimer=null;animationId=null;paused=!1;gameOver=!1;destroyed=!1;isInvertedDisplay=!1;showGrid=!0;constructor(e,t){this.canvas=e,this.ctx=e.getContext(`2d`),this.colors=t.colors,this.sound=t.sound,this.random=t.random??Math.random,this.onStatsChange=t.onStatsChange,this.onGameOver=t.onGameOver,this.resetBoardState(),this.resize()}start(){this.resetBoardState(),this.seedInitialPieces(),this.startSpawnTimer(),this.resetDropClock=!0,this.animationId=requestAnimationFrame(e=>this.loop(e))}destroy(){this.destroyed=!0,this.animationId!==null&&(cancelAnimationFrame(this.animationId),this.animationId=null),this.clearSpawnTimer()}restart(){this.resetBoardState(),this.gameOver=!1,this.paused=!1,this.seedInitialPieces(),this.startSpawnTimer(),this.resetDropClock=!0,this.emitStats()}pause(){this.paused||this.gameOver||(this.paused=!0,this.clearSpawnTimer())}resume(){this.paused&&!this.gameOver&&(this.paused=!1,this.startSpawnTimer(),this.resetDropClock=!0)}togglePause(){this.paused?this.resume():this.pause()}isPaused(){return this.paused}isGameOver(){return this.gameOver}getStats(){return{score:this.score,level:this.level,rows:this.rowsCleared}}resize(){let e=typeof window<`u`&&window.devicePixelRatio?window.devicePixelRatio:1,t=typeof window<`u`?window.innerWidth:900,n=typeof window<`u`?window.innerHeight:900,r=Math.max(240,Math.floor(Math.min(t,n)*.9));this.size=r,this.center=r/2,this.radiusStep=r/2/nu,this.canvas.style.width=`${r}px`,this.canvas.style.height=`${r}px`,this.canvas.width=Math.round(r*e),this.canvas.height=Math.round(r*e),this.ctx&&this.ctx.setTransform(e,0,0,e,0,0)}moveLeft(){this.applyMove(0,-1,!0)}moveRight(){this.applyMove(0,1,!0)}softDrop(){this.applyMove(1,0,!1)}hardDrop(){let e=this.getCurrentPiece();if(this.canInput()&&e){for(;this.movePiece(e,1,0););this.landPiece(e)}}rotateCW(){this.applyRotate(!0)}rotateCCW(){this.applyRotate(!1)}toggleInvert(){this.isInvertedDisplay=!this.isInvertedDisplay}applyMove(e,t,n){let r=this.getCurrentPiece();this.canInput()&&r&&this.movePiece(r,e,t)&&n&&this.sound?.move()}applyRotate(e){let t=this.getCurrentPiece();this.canInput()&&t&&this.rotatePiece(t,e)&&this.sound?.rotate()}canInput(){return!this.paused&&!this.gameOver&&this.activePieces.length>0}getCurrentPiece(){return this.activePieces[this.currentPieceIndex]}canMove(e,t,n){let{r,s:i,type:a,orientation:o}=e;return iu[a].orientations[o].every(([e,a])=>{let o=r+t+e,s=(i+n+a+H)%H;return o<0||o>ru?!1:!this.board[o][s]})}movePiece(e,t,n){return this.canMove(e,t,n)?(e.r+=t,e.s=(e.s+n+H)%H,!0):!1}rotatePiece(e,t){let n=iu[e.type].orientations,r=(e.orientation+(t?1:-1)+n.length)%n.length,i={...e,orientation:r};return this.canMove(i,0,0)?(e.orientation=r,!0):!1}landPiece(e){let{r:t,s:n,type:r,orientation:i}=e;iu[r].orientations[i].forEach(([e,i])=>{let a=t+e,o=(n+i+H)%H;a>=0&&a<=ru&&(this.board[a][o]=iu[r].color)}),this.activePieces=this.activePieces.filter(t=>t!==e),this.currentPieceIndex>=this.activePieces.length&&(this.currentPieceIndex=this.activePieces.length-1),this.sound?.lock(),this.checkRows()}checkRows(){let e=0;for(let t=0;t<=ru;t++)if(this.board[t].every(e=>e)){e++,this.board[t].fill(null);for(let e=t-1;e>=0;e--)this.board[e+1]=[...this.board[e]];this.board[0].fill(null)}return e>0&&(this.rowsCleared+=e,this.score+=100*e,this.sound?.clear(e),this.updateLevel(),this.emitStats()),e}updateLevel(){let e=Math.floor(this.rowsCleared/10)+1;e>this.level&&(this.level=e,this.currentSpawnInterval=Math.max(500,su-200*(this.level-1)),this.spawnTimer!==null&&this.startSpawnTimer(),this.dropInterval=Math.max(50,ou-50*(this.level-1)),this.sound?.levelUp())}generatePiece(){let e=au[Math.floor(this.random()*au.length)],t=[];for(let n=0;n<H;n++)this.canMove({r:0,s:n,type:e,orientation:0},0,0)&&t.push(n);return t.length===0?null:{r:0,s:t[Math.floor(this.random()*t.length)],type:e,orientation:0}}spawnPiece(){this.nextPiece&&this.canMove(this.nextPiece,0,0)?(this.activePieces.push(this.nextPiece),this.activePieces.length===1&&(this.currentPieceIndex=0),this.nextPiece=this.generatePiece()):this.endGame()}endGame(){this.gameOver=!0,this.paused=!0,this.clearSpawnTimer(),this.sound?.gameOver(),this.onGameOver?.(this.getStats())}resetBoardState(){this.board=Array.from({length:nu},()=>Array(H).fill(null)),this.activePieces=[],this.currentPieceIndex=0,this.nextPiece=null,this.score=0,this.rowsCleared=0,this.level=1,this.dropInterval=ou,this.currentSpawnInterval=su,this.isInvertedDisplay=!1}seedInitialPieces(){this.nextPiece=this.generatePiece(),this.nextPiece&&=(this.activePieces.push(this.nextPiece),this.currentPieceIndex=0,this.generatePiece())}startSpawnTimer(){this.clearSpawnTimer(),this.spawnTimer=setInterval(()=>this.spawnPiece(),this.currentSpawnInterval)}clearSpawnTimer(){this.spawnTimer!==null&&(clearInterval(this.spawnTimer),this.spawnTimer=null)}emitStats(){this.onStatsChange?.(this.getStats())}loop(e){if(!this.destroyed){if(!this.paused&&!this.gameOver&&(this.resetDropClock&&=(this.lastDropTime=e,!1),e-this.lastDropTime>this.dropInterval)){for(let e of[...this.activePieces])this.activePieces.includes(e)&&(this.movePiece(e,1,0)||this.landPiece(e));this.lastDropTime=e}this.render(),this.animationId=requestAnimationFrame(e=>this.loop(e))}}render(){let e=this.ctx;e&&(e.clearRect(0,0,this.size,this.size),e.fillStyle=this.colors.bg,e.fillRect(0,0,this.size,this.size),this.drawGrid(e),this.drawBoard(e),this.drawPieces(e),this.drawNextPiece(e),this.drawScore(e))}drawGrid(e){if(!this.showGrid)return;e.strokeStyle=this.colors.grid,e.lineWidth=1;for(let t=0;t<=18;t++)e.beginPath(),e.arc(this.center,this.center,(nu-t)*this.radiusStep,0,2*Math.PI),e.stroke();let t=6*this.radiusStep,n=this.size/2;for(let r=0;r<H;r++){let i=2*Math.PI/H*r;e.beginPath(),e.moveTo(this.center+t*Math.cos(i),this.center+t*Math.sin(i)),e.lineTo(this.center+n*Math.cos(i),this.center+n*Math.sin(i)),e.stroke()}}drawCell(e,t,n,r){let i=this.isInvertedDisplay?ru-t:t,a=(nu-i-1)*this.radiusStep,o=(nu-i)*this.radiusStep,s=2*Math.PI/H*n,c=(n+1)*(2*Math.PI/H);e.fillStyle=r,e.beginPath(),e.arc(this.center,this.center,o,s,c,!1),e.lineTo(this.center+a*Math.cos(c),this.center+a*Math.sin(c)),e.arc(this.center,this.center,a,c,s,!0),e.closePath(),e.fill(),e.strokeStyle=this.colors.bg,e.lineWidth=1,e.stroke()}drawBoard(e){for(let t=0;t<=ru;t++)for(let n=0;n<H;n++){let r=this.board[t][n];r&&this.drawCell(e,t,n,r)}}drawPieces(e){this.activePieces.forEach((t,n)=>{let{r,s:i,type:a,orientation:o}=t,s=n===this.currentPieceIndex?iu[a].color:`gray`;iu[a].orientations[o].forEach(([t,n])=>{let a=r+t,o=(i+n+H)%H;a>=0&&a<=ru&&this.drawCell(e,a,o,s)})})}drawNextPiece(e){if(!this.nextPiece)return;e.save(),e.globalAlpha=.5;let{r:t,s:n,type:r,orientation:i}=this.nextPiece;iu[r].orientations[i].forEach(([i,a])=>{let o=t+i,s=(n+a+H)%H;o>=0&&o<=ru&&this.drawCell(e,o,s,iu[r].color)}),e.restore()}drawScore(e){e.font=`16px "Fira Code", monospace`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=this.colors.text,e.fillText(`Score: ${this.score}`,this.center,this.center-20),e.fillText(`Level: ${this.level}`,this.center,this.center),e.fillText(`Rows: ${this.rowsCleared}`,this.center,this.center+20)}getBoard(){return this.board}getActivePieces(){return this.activePieces}getDropInterval(){return this.dropInterval}},lu=`polartetris.muted`;function uu(){try{return localStorage.getItem(lu)===`1`}catch{return!1}}function du(e){try{localStorage.setItem(lu,e?`1`:`0`)}catch{}}var fu=class{ctx=null;muted;constructor(e){this.muted=e??uu()}isMuted(){return this.muted}setMuted(e){this.muted=e,du(e)}toggleMute(){return this.setMuted(!this.muted),this.muted}resume(){let e=this.ensureContext();e?.state===`suspended`&&e.resume()}close(){this.ctx&&=(this.ctx.close(),null)}move(){this.tone(220,.04,0,`square`,.035)}rotate(){this.tone(330,.05,0,`square`,.035)}lock(){this.tone(160,.07,0,`triangle`,.045)}clear(e){let t=Math.max(1,Math.min(e,4));for(let e=0;e<t;e++)this.tone(440+e*150,.12,e*.07,`sine`,.05)}levelUp(){[523,659,784].forEach((e,t)=>this.tone(e,.12,t*.08,`sine`,.05))}gameOver(){[330,247,165].forEach((e,t)=>this.tone(e,.18,t*.14,`sawtooth`,.05))}ensureContext(){if(this.muted)return null;if(this.ctx)return this.ctx;if(typeof AudioContext>`u`)return null;try{this.ctx=new AudioContext}catch{this.ctx=null}return this.ctx}tone(e,t,n,r,i){let a=this.ensureContext();if(!a)return;let o=a.currentTime+n,s=a.createOscillator(),c=a.createGain();s.type=r,s.frequency.value=e,c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c),c.connect(a.destination),s.start(o),s.stop(o+t)}},pu=class{themeManager;refocusTerminal;active=!1;state=`playing`;game=null;sound=null;bestScore=0;overlay=null;terminalInput=null;bestEl=null;scoreEl=null;menuEl=null;soundButton=null;gameOverEl=null;gameOverStatsEl=null;menuButtons=[];menuIndex=0;constructor(e,t){this.themeManager=e,this.refocusTerminal=t}isActive(){return this.active}launch(e={}){if(this.active)return;this.active=!0,this.state=`playing`,this.bestScore=eu(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),this.terminalInput=document.getElementById(`terminal-input`),this.terminalInput&&(this.terminalInput.disabled=!0),document.body.classList.add(`pt-active`),this.sound=new fu(e.mute),this.sound.resume();let t=this.buildOverlay();this.overlay=t,document.body.appendChild(t);let n=t.querySelector(`.pt-canvas`);n&&(this.game=new cu(n,{colors:this.currentColors(),sound:this.sound,onStatsChange:e=>this.onStatsChange(e),onGameOver:e=>this.onGameOver(e)}),document.addEventListener(`keydown`,this.onKeyDown,!0),window.addEventListener(`resize`,this.onResize),document.addEventListener(`visibilitychange`,this.onVisibility),this.game.start(),t.focus())}currentColors(){let e=this.themeManager.getCurrentColors();return{bg:e[`--terminal-bg`],grid:e[`--terminal-dim`],text:e[`--terminal-fg`]}}buildOverlay(){let e=this.themeManager.getCurrentColors(),t=document.createElement(`div`);t.className=`pt-overlay`,t.tabIndex=-1,t.setAttribute(`role`,`application`),t.setAttribute(`aria-label`,`Polar Tetris game`),t.style.setProperty(`--pt-bg`,e[`--terminal-bg`]),t.style.setProperty(`--pt-bg2`,e[`--terminal-bg-secondary`]),t.style.setProperty(`--pt-fg`,e[`--terminal-fg`]),t.style.setProperty(`--pt-accent`,e[`--terminal-accent`]),t.style.setProperty(`--pt-dim`,e[`--terminal-dim`]);let n=document.createElement(`div`);n.className=`pt-topbar`;let r=document.createElement(`span`);r.className=`pt-title`,r.textContent=`POLAR TETRIS`,this.scoreEl=document.createElement(`span`),this.scoreEl.className=`pt-score`,this.scoreEl.textContent=`SCORE 0`,this.bestEl=document.createElement(`span`),this.bestEl.className=`pt-best`,this.bestEl.textContent=`BEST ${this.bestScore}`,n.append(r,this.scoreEl,this.bestEl);let i=document.createElement(`canvas`);i.className=`pt-canvas`;let a=document.createElement(`div`);return a.className=`pt-hint`,a.textContent=`← → move · ↑ / A rotate · Space drop · O invert · Esc menu`,t.append(n,i,a,this.buildTouchControls(),this.buildMenu(),this.buildGameOver()),t}buildTouchControls(){let e=[{label:`↺`,ariaLabel:`Rotate`,action:()=>this.game?.rotateCW()},{label:`◀`,ariaLabel:`Move left`,action:()=>this.game?.moveLeft()},{label:`▼`,ariaLabel:`Soft drop`,action:()=>this.game?.softDrop()},{label:`▶`,ariaLabel:`Move right`,action:()=>this.game?.moveRight()},{label:`⤓`,ariaLabel:`Hard drop`,action:()=>this.game?.hardDrop()},{label:`☰`,ariaLabel:`Menu`,action:()=>this.openMenu()}],t=document.createElement(`div`);t.className=`pt-touch`;for(let n of e){let e=document.createElement(`button`);e.type=`button`,e.className=`pt-touch-btn`,e.textContent=n.label,e.setAttribute(`aria-label`,n.ariaLabel),e.addEventListener(`pointerdown`,e=>{e.preventDefault(),(this.state===`playing`||n.ariaLabel===`Menu`)&&n.action()}),t.appendChild(e)}return t}buildMenu(){let e=document.createElement(`div`);e.className=`pt-menu`,e.setAttribute(`role`,`menu`),e.hidden=!0;let t=document.createElement(`div`);t.className=`pt-panel`;let n=document.createElement(`h2`);n.textContent=`Paused`,t.appendChild(n);let r=this.makeMenuButton(`Resume`,()=>this.resume()),i=this.makeMenuButton(`Restart`,()=>this.restart());this.soundButton=this.makeMenuButton(this.soundLabel(),()=>this.toggleSound());let a=this.makeMenuButton(`Quit game`,()=>this.quit());return a.classList.add(`pt-quit`),this.menuButtons=[r,i,this.soundButton,a],t.append(r,i,this.soundButton,a),e.appendChild(t),this.menuEl=e,e}buildGameOver(){let e=document.createElement(`div`);e.className=`pt-gameover`,e.hidden=!0;let t=document.createElement(`div`);t.className=`pt-panel`;let n=document.createElement(`h2`);n.textContent=`Game Over`,this.gameOverStatsEl=document.createElement(`p`),this.gameOverStatsEl.className=`pt-gameover-stats`;let r=this.makeMenuButton(`Play again`,()=>this.restart()),i=this.makeMenuButton(`Quit game`,()=>this.quit());return i.classList.add(`pt-quit`),t.append(n,this.gameOverStatsEl,r,i),e.appendChild(t),this.gameOverEl=e,e}makeMenuButton(e,t){let n=document.createElement(`button`);return n.type=`button`,n.className=`pt-menu-btn`,n.textContent=e,n.addEventListener(`click`,t),n}onStatsChange(e){this.scoreEl&&(this.scoreEl.textContent=`SCORE ${e.score}`),e.score>this.bestScore&&(this.bestScore=e.score,this.bestEl&&(this.bestEl.textContent=`BEST ${this.bestScore}`))}onGameOver(e){this.state=`over`,this.bestScore=tu(e.score),this.bestEl&&(this.bestEl.textContent=`BEST ${this.bestScore}`),this.gameOverStatsEl&&(this.gameOverStatsEl.textContent=`Score ${e.score} · Level ${e.level} · Rows ${e.rows} · Best ${this.bestScore}`),this.gameOverEl&&(this.gameOverEl.hidden=!1),this.focusFirstButton(this.gameOverEl)}openMenu(){this.state===`playing`&&this.game&&(this.state=`menu`,this.game.pause(),this.soundButton&&(this.soundButton.textContent=this.soundLabel()),this.menuEl&&(this.menuEl.hidden=!1),this.menuIndex=0,this.focusMenuButton(0))}resume(){this.state===`menu`&&(this.state=`playing`,this.menuEl&&(this.menuEl.hidden=!0),this.game?.resume(),this.overlay?.focus())}restart(){this.menuEl&&(this.menuEl.hidden=!0),this.gameOverEl&&(this.gameOverEl.hidden=!0),this.state=`playing`,this.game?.restart(),this.scoreEl&&(this.scoreEl.textContent=`SCORE 0`),this.overlay?.focus()}toggleSound(){this.sound&&(this.sound.setMuted(!this.sound.isMuted()),this.sound.isMuted()||this.sound.resume(),this.soundButton&&(this.soundButton.textContent=this.soundLabel()))}soundLabel(){return this.sound?.isMuted()?`Sound: Off`:`Sound: On`}quit(){this.active&&(this.game&&(this.bestScore=tu(this.game.getStats().score)),document.removeEventListener(`keydown`,this.onKeyDown,!0),window.removeEventListener(`resize`,this.onResize),document.removeEventListener(`visibilitychange`,this.onVisibility),this.game?.destroy(),this.sound?.close(),this.overlay?.remove(),document.body.classList.remove(`pt-active`),this.terminalInput&&(this.terminalInput.disabled=!1),this.game=null,this.sound=null,this.overlay=null,this.terminalInput=null,this.menuButtons=[],this.active=!1,this.state=`playing`,this.refocusTerminal())}onKeyDown=e=>{this.active&&(this.state===`over`?this.handleGameOverKey(e):this.state===`menu`?this.handleMenuKey(e):this.handlePlayKey(e))};handlePlayKey(e){let t=this.game;if(!t)return;let n=e.key,r=!0;switch(n){case`ArrowLeft`:t.moveLeft();break;case`ArrowRight`:t.moveRight();break;case`ArrowDown`:t.softDrop();break;case`ArrowUp`:t.rotateCW();break;case` `:t.hardDrop();break;case`a`:case`A`:t.rotateCCW();break;case`o`:case`O`:t.toggleInvert();break;case`m`:case`M`:this.toggleSound();break;case`Escape`:case`q`:case`Q`:case`p`:case`P`:this.openMenu();break;default:r=!1}r&&(e.preventDefault(),e.stopPropagation())}handleMenuKey(e){let t=e.key,n=!0;switch(t){case`ArrowDown`:this.focusMenuButton(this.menuIndex+1);break;case`ArrowUp`:this.focusMenuButton(this.menuIndex-1);break;case`Enter`:case` `:this.menuButtons[this.menuIndex]?.click();break;case`Escape`:case`q`:case`Q`:case`p`:case`P`:this.resume();break;default:n=!1}n&&(e.preventDefault(),e.stopPropagation())}handleGameOverKey(e){let t=e.key,n=!0;switch(t){case`Enter`:case` `:this.restart();break;case`Escape`:case`q`:case`Q`:this.quit();break;default:n=!1}n&&(e.preventDefault(),e.stopPropagation())}focusMenuButton(e){if(this.menuButtons.length===0)return;let t=this.menuButtons.length;this.menuIndex=(e%t+t)%t,this.menuButtons[this.menuIndex].focus()}focusFirstButton(e){e?.querySelector(`button`)?.focus()}onResize=()=>{this.game?.resize()};onVisibility=()=>{document.hidden&&this.state===`playing`&&this.openMenu()}},mu=class{static generateHeader(){return`
 ██████╗  █████╗ ██████╗ ██╗███╗   ██╗     ██████╗██╗  ██╗ █████╗ ███╗   ███╗██████╗ ███████╗██████╗ ███████╗
 ██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║    ██╔════╝██║  ██║██╔══██╗████╗ ████║██╔══██╗██╔════╝██╔══██╗██╔════╝
 ██║  ██║███████║██████╔╝██║██╔██╗ ██║    ██║     ███████║███████║██╔████╔██║██████╔╝█████╗  ██████╔╝███████╗
 ██║  ██║██╔══██║██╔══██╗██║██║╚██╗██║    ██║     ██╔══██║██╔══██║██║╚██╔╝██║██╔══██╗██╔══╝  ██╔══██╗╚════██║
 ██████╔╝██║  ██║██║  ██║██║██║ ╚████║    ╚██████╗██║  ██║██║  ██║██║ ╚═╝ ██║██████╔╝███████╗██║  ██║███████║
 ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝     ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚═════╝ ╚══════╝╚═╝  ╚═╝╚══════╝
`}static getTagline(){return A.tagline}};function hu(e,t){this.v=e,this.k=t}function gu(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function _u(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function ed(e,t){return _u(e,t)||td(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function td(e,t){if(e){if(typeof e==`string`)return gu(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?gu(e,t):void 0}}function nd(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof hu;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}nd.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},nd.prototype.next=function(e){return this._invoke(`next`,e)},nd.prototype.throw=function(e){return this._invoke(`throw`,e)},nd.prototype.return=function(e){return this._invoke(`return`,e)};var rd=Object.entries,id=Object.keys,ad=Object.setPrototypeOf,od=Object.isFrozen,sd=Object.getPrototypeOf,cd=Object.getOwnPropertyDescriptor,U=Object.freeze,W=Object.seal,ld=Object.create,ud=typeof Reflect<`u`&&Reflect,dd=ud.apply,fd=ud.construct;U||=function(e){return e},W||=function(e){return e},dd||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},fd||=function(e){return new e(...[...arguments].slice(1))};var G=J(Array.prototype.forEach),pd=J(Array.prototype.lastIndexOf),md=J(Array.prototype.pop),hd=J(Array.prototype.push),gd=J(Array.prototype.slice),_d=J(Array.prototype.splice),ef=Array.isArray,tf=ip(Set),nf=J(Set.prototype.add),rf=J(Set.prototype.has),af=J(Set.prototype.delete),of=ip(Map),sf=J(Map.prototype.get),cf=J(Map.prototype.set),lf=J(String.prototype.toLowerCase),uf=J(String.prototype.toString),df=J(String.prototype.match),ff=J(String.prototype.replace),pf=J(String.prototype.indexOf),mf=J(String.prototype.trim),hf=J(Number.prototype.toString),gf=J(Boolean.prototype.toString),_f=typeof BigInt>`u`?null:J(BigInt.prototype.toString),ep=typeof Symbol>`u`?null:J(Symbol.prototype.toString),K=J(Object.prototype.hasOwnProperty),tp=J(Object.prototype.toString),np=RegExp.prototype.test,q=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),dd(np,e,[t])},rp=ip(TypeError);function J(e){return function(t){var n=[...arguments].slice(1);return dd(e,t,n)}}function ip(e){return function(){return fd(e,[...arguments])}}function Y(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:lf;if(ad&&ad(e,null),!ef(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(od(t)||(t[r]=e),i=e)}e[i]=!0}return e}function ap(e){for(let t=0;t<e.length;t++)K(e,t)||(e[t]=null);return e}function op(e){let t=ld(null);for(let r of rd(e)){var n=ed(r,2);let i=n[0],a=n[1];K(e,i)&&(t[i]=ef(a)?ap(a):a&&typeof a==`object`&&a.constructor===Object?op(a):a)}return t}function sp(e){let t=ld(null),n=id(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function cp(e){switch(typeof e){case`string`:return e;case`number`:return hf(e);case`boolean`:return gf(e);case`bigint`:return _f?_f(e):`0`;case`symbol`:return ep?ep(e):`Symbol()`;case`undefined`:return tp(e);case`function`:case`object`:{if(e===null)return tp(e);let t=e,n=lp(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:tp(e)}return tp(e)}default:return tp(e)}}function lp(e,t){for(;e!==null;){let n=cd(e,t);if(n){if(n.get)return J(n.get);if(typeof n.value==`function`)return J(n.value)}e=sd(e)}return function(){return null}}function up(e,t){for(;e!==null;){let n=cd(e,t);if(n)return n.get?J(n.get):null;e=sd(e)}return null}function dp(e){if(!e)return!1;try{return q(e,``),!0}catch{return!1}}var fp=U(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),pp=U(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),mp=U([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),hp=U([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),gp=U(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),_p=U([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),em=U([`#text`]),tm=U(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),nm=U(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),rm=U(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),im=U([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),am=W(/{{[\w\W]*|^[\w\W]*}}/g),om=W(/<%[\w\W]*|^[\w\W]*%>/g),sm=W(/\${[\w\W]*/g),cm=W(/{{|}}|\${|<%|%>/),lm=W(/[^\t\n\f\r ]/),um=W(/\u0000/g),dm=W(/^data-[\-\w.\u00B7-\uFFFF]+$/),fm=W(/^aria-[\-\w]+$/),pm=W(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),mm=W(/^(?:\w+script|data):/i),hm=W(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),gm=W(/^html$/i),_m=W(/^[a-z][.\w]*(-[.\w]+)+$/i),eh=W(/<[/\w!]/g),th=W(/<[/\w]/g),nh=W(/<[/\w]|^-?>|--!?>|<!-$/g),rh=W(/<\/no(script|embed|frames)/i),ih=W(/\/>/i),ah=W(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),oh=W(/^[\r\n\t ]+/),X={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},sh=U(Y({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),ch=U(Y({},[`textarea`,`title`])),lh=U(Y({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),uh=function(){return typeof window>`u`?null:window},dh=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},fh=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},ph=function(e,t,n,r){return K(e,t)&&ef(e[t])?Y(r.base?sp(r.base):{},e[t],r.transform):n},mh=function(e,t,n){let r=K(e,t)?e[t]:void 0;return r&&typeof r==`object`?op(r):n};function hh(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:uh(),t=e=>hh(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==X.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=lp(f,`remove`),m=lp(f,`removeChild`),h=lp(f,`removeAttributeNode`),g=lp(f,`nextSibling`),_=lp(f,`childNodes`),v=lp(f,`parentNode`),y=lp(f,`shadowRoot`),b=lp(f,`attributes`),x=o&&o.prototype?lp(o.prototype,`nodeType`):null,S=o&&o.prototype?lp(o.prototype,`nodeName`):null,ee=o&&o.prototype?lp(o.prototype,`ownerDocument`):null,C=function(e){return x?x(e):e.nodeType},w=function(e){return S?S(e):e.nodeName},te=up(f,`namespaceURI`),ne=function(e){return te?te(e):e.namespaceURI},re=function(e){return C(e)===X.element?b(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let T,E=``,ie,ae=!1,oe=0,se=function(){if(oe>0)throw rp(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},ce=function(e){se(),oe++;try{return T.createHTML(e)}finally{oe--}},D=function(e){return T&&on?ce(e):e},O=function(e){se(),oe++;try{return T.createScriptURL(e)}finally{oe--}},le=function(){return ae||=(ie=dh(d,i),!0),ie},k=n,ue=k.implementation,A=k.createNodeIterator,de=k.createDocumentFragment,j=k.getElementsByTagName,fe=r.importNode,M=fh();t.isSupported=typeof rd==`function`&&typeof v==`function`&&ue&&ue.createHTMLDocument!==void 0;let pe=am,me=om,he=sm,ge=dm,_e=fm,et=mm,tt=hm,nt=_m,rt=pm,N=null,it=Y({},[...fp,...pp,...mp,...gp,...em]),P=null,at=Y({},[...tm,...nm,...rm,...im]),ot=null,st=null,ct=null,lt=Object.seal(ld(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),ut=!0,dt=!0,ft=!1,pt=!0,mt=!1,ht=!0,gt=!1,_t=!1,en=null,tn=null,nn=!1,rn=!1,an=!1,on=!1,sn=!0,cn=!1,ln=`user-content-`,un=!0,dn=!1,fn=null,pn=null,mn=!1,hn=null,gn=Y({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),_n=null,er=Y({},[`audio`,`video`,`img`,`source`,`image`,`track`]),tr=null,nr=Y({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),rr=`http://www.w3.org/1998/Math/MathML`,ir=`http://www.w3.org/2000/svg`,ar=`http://www.w3.org/1999/xhtml`,or=ar,sr=!1,cr=null,lr=Y({},[rr,ir,ar],uf),ur=U(Y({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),dr=null,fr=U(Y({},[`annotation-xml`])),pr=null,mr=U(ld(null)),hr=Y({},[`title`,`style`,`font`,`a`,`script`]),gr=null,_r=[`application/xhtml+xml`,`text/html`],F=null,ei=null,ti=null,ni=n.createElement(`form`),ri=function(e){return e instanceof RegExp||e instanceof Function},ii=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=op(e),gr=_r.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,F=gr===`application/xhtml+xml`?uf:lf,N=ph(e,`ALLOWED_TAGS`,it,{transform:F}),P=ph(e,`ALLOWED_ATTR`,at,{transform:F}),cr=ph(e,`ALLOWED_NAMESPACES`,lr,{transform:uf}),tr=ph(e,`ADD_URI_SAFE_ATTR`,nr,{transform:F,base:nr}),_n=ph(e,`ADD_DATA_URI_TAGS`,er,{transform:F,base:er}),hn=ph(e,`FORBID_CONTENTS`,gn,{transform:F}),st=ph(e,`FORBID_TAGS`,ld(null),{transform:F}),ct=ph(e,`FORBID_ATTR`,ld(null),{transform:F}),mn=K(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?op(e.USE_PROFILES):e.USE_PROFILES:!1,ut=e.ALLOW_ARIA_ATTR!==!1,dt=e.ALLOW_DATA_ATTR!==!1,ft=e.ALLOW_UNKNOWN_PROTOCOLS||!1,pt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,mt=e.SAFE_FOR_TEMPLATES||!1,ht=e.SAFE_FOR_XML!==!1,gt=e.WHOLE_DOCUMENT||!1,rn=e.RETURN_DOM||!1,an=e.RETURN_DOM_FRAGMENT||!1,on=e.RETURN_TRUSTED_TYPE||!1,nn=e.FORCE_BODY||!1,sn=e.SANITIZE_DOM!==!1,cn=e.SANITIZE_NAMED_PROPS||!1,un=e.KEEP_CONTENT!==!1,dn=e.IN_PLACE||!1,rt=dp(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:pm,or=typeof e.NAMESPACE==`string`?e.NAMESPACE:ar,dr=mh(e,`MATHML_TEXT_INTEGRATION_POINTS`,ur),pr=mh(e,`HTML_INTEGRATION_POINTS`,fr);let t=mh(e,`CUSTOM_ELEMENT_HANDLING`,mr);if(ot=ld(null),K(t,`tagNameCheck`)&&ri(t.tagNameCheck)&&(ot.tagNameCheck=t.tagNameCheck),K(t,`attributeNameCheck`)&&ri(t.attributeNameCheck)&&(ot.attributeNameCheck=t.attributeNameCheck),K(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(ot.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),W(ot),mt&&(dt=!1),an&&(rn=!0),mn&&((K(e,`ALLOWED_TAGS`)||K(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),N=Y({},em),P=ld(null),mn.html===!0&&(Y(N,fp),Y(P,tm)),mn.svg===!0&&(Y(N,pp),Y(P,nm),Y(P,im)),mn.svgFilters===!0&&(Y(N,mp),Y(P,nm),Y(P,im)),mn.mathMl===!0&&(Y(N,gp),Y(P,rm),Y(P,im))),lt.tagCheck=null,lt.attributeCheck=null,K(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?lt.tagCheck=e.ADD_TAGS:ef(e.ADD_TAGS)&&(N===it&&(N=sp(N)),Y(N,e.ADD_TAGS,F))),K(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?lt.attributeCheck=e.ADD_ATTR:ef(e.ADD_ATTR)&&(P===at&&(P=sp(P)),Y(P,e.ADD_ATTR,F))),K(e,`ADD_FORBID_CONTENTS`)&&ef(e.ADD_FORBID_CONTENTS)&&(hn===gn&&(hn=sp(hn)),Y(hn,e.ADD_FORBID_CONTENTS,F)),un&&(N[`#text`]=!0),gt&&Y(N,[`html`,`head`,`body`]),N.table&&(N.tbody=!0,delete st.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw rp(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw rp(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=T;T=e.TRUSTED_TYPES_POLICY;try{E=ce(``)}catch(e){throw T=t,e}}else e.TRUSTED_TYPES_POLICY===null?(T=void 0,E=``):(T===void 0&&(T=le()),T&&typeof E==`string`&&(E=ce(``)));ei=U(e)},ai=Y({},[...pp,...mp,...hp]),oi=Y({},[...gp,..._p]),si=function(e,t,n){return t===ar?e===`svg`:t===rr?e===`svg`&&(n===`annotation-xml`||dr[n]):!!ai[e]},ci=function(e,t,n){return t===ar?e===`math`:t===ir?e===`math`&&pr[n]:!!oi[e]},li=function(e,t,n){return t===ir&&!pr[n]||t===rr&&!dr[n]?!1:!oi[e]&&(hr[e]||!ai[e])},ui=function(e){let t=ne(e),n=lf(w(e)),r=v(e),i=or,a=`template`;return r&&C(r)===X.element&&(i=ne(r),a=lf(w(r))),cr[t]?t===ir?si(n,i,a):t===rr?ci(n,i,a):t===ar?li(n,i,a):gr===`application/xhtml+xml`:!1},di=function(e){hd(t.removed,{element:e}),sa(e);try{v(e).removeChild(e)}catch{if(p(e),!v(e))throw rp(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},fi=function(e,t,n){try{h(e,t)}catch{try{e.removeAttribute(n)}catch{}}},pi=function(e){_i(e);let t=_(e);t&&G(gd(t),t=>{try{m(e,t)}catch{}}),C(e)===X.element&&hi(e,!1)},mi=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(hd(t.removed,{attribute:r||null,from:n}),r)fi(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(rn||an)try{di(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},hi=function(e,t){let n=b(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&P[F(a)])&&fi(e,i,a)}},gi=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&C(e)===X.element){let t=y(e);_a(t)&&r.push(t)}let i=_(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},_i=function(e){gi(e,e=>{C(e)===X.element&&hi(e,!0)})},ea=function(e){let t=[];return gi(e,e=>{t.push(e)},!0),t},ta=function(e){let t=null;return u&&G(e,e=>{C(e)===X.element&&F(w(e))===`selectedcontent`&&(t||=new u(()=>void 0)).observe(e,{childList:!0})}),t},na=function(e){G(e.takeRecords(),e=>{G(e.addedNodes,_i),G(e.removedNodes,_i)}),e.disconnect()},ra=function(e,t){let n=tf();G(ea(e),e=>{C(e)===X.element&&nf(n,e)}),G(t,e=>{C(e)===X.element&&!rf(n,e)&&hi(e,!0)})},I=function(e,n){let r=!1;return G(t.removed,t=>{t.element&&(r||=t.element===e,_i(t.element))}),ra(e,n),r},ia=function(e,t){pi(e),I(e,t)},aa=function(e,t){let n=fn,r=null,i=()=>(r||(r=tf(),G(t,e=>{nf(r,e)})),r);for(let t=0;;t++){let r=ea(e),a=[e],o=!1;if(G(r,e=>{C(e)===X.documentFragment?hd(a,e):!o&&!rf(n,e)&&(o=rf(i(),e))}),!o)return;if(t>=8)throw rp(`the tree kept changing during in-place sanitization; refusing to return it`);G(a,(t,n)=>{L(t,n>0,e,i())})}},L=function(e,t,n,r){let i=ua(e),a;for(;a=i.nextNode();)rf(r,a)&&!rf(fn,a)&&(t&&to(M.uponSanitizeShadowNode,a,null),go(a,n))},oa=function(e){if(!fn)return;nf(fn,e);let t=sf(pn,e);if(t!==void 0){if(t>=8)throw rp(`the tree kept changing during in-place sanitization; refusing to return it`);cf(pn,e,t+1)}},sa=function(e){fn&&(af(fn,e),sf(pn,e)===void 0&&cf(pn,e,0))},R=function(e,t){return ht?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},ca=function(e){ht&&gi(e,e=>{let t=C(e);if(t===X.processingInstruction||t===X.comment&&q(th,e.data)){try{p(e)}catch{}return!1}if(t===X.element){let t=e,n=F(w(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&R(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},la=function(e){let t=null,r=null;if(nn)e=`<remove></remove>`+e;else{let t=df(e,oh);r=t&&t[0]}gr===`application/xhtml+xml`&&or===ar&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=T?ce(e):e;if(or===ar)try{t=new l().parseFromString(i,gr)}catch{}if(!t||!t.documentElement){t=ue.createDocument(or,`template`,null);try{t.documentElement.innerHTML=sr?E:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),or===ar?j.call(t,gt?`html`:`body`)[0]:gt?t.documentElement:a},ua=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=ee?ee(e):e.ownerDocument;return A.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},z=function(e){return e=ff(e,pe,` `),e=ff(e,me,` `),e=ff(e,he,` `)},da=function(e){ma(e);let t=e.querySelectorAll?.call(e,`template`);t&&G(t,e=>{_a(e.content)&&da(e.content)})},fa=Y({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),pa=function(e){if(gr===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&G(t,t=>{G(gd(_(t)),n=>{let r=C(n);if(!(r===X.text?q(lm,n.data):r===X.element&&!fa[lf(w(n))]))return;let i=t;for(;i&&lf(w(i))!==`table`;)i=i===e?null:v(i);let a=i&&i!==e?v(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},ma=function(e){pa(e),e.normalize();let t=ua(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(q(um,e)&&(e=ff(e,um,``),r.data=e),q(cm,e)&&(e=z(e),r.data=e),e&&C(r)===X.text){if(n){let t=n.data;q(cm,t[t.length-1]+e[0])&&(n.data=z(t+e[0]))}n=r}r=t.nextNode()}},ha=function(e){let t=S?S(e):null;return typeof t!=`string`||F(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==b(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==x(e)||e.childNodes!==_(e)},ga=function(e){if(!x||typeof e!=`object`||!e)return null;try{let t=x(e);return typeof t==`number`?t:null}catch{return null}},_a=function(e){return ga(e)===X.documentFragment},eo=function(e){return ga(e)!==null};function to(e,n,r){e.length!==0&&G(e,e=>{e.call(t,n,r,ei)})}let no=function(e,t){let n=!!lh[t],r=!!sh[t];return!n&&!r&&!ch[t]||ne(e)!==ar?!1:n?e.hasChildNodes():eo(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&q(eh,e.textContent)},ro=function(e,t,n,r){return!!(ht&&n===X.element&&(t!==`body`||v(e)!==r)&&e.hasChildNodes()&&!eo(e.firstElementChild)&&q(eh,e.textContent)&&q(eh,e.innerHTML)||ht&&n===X.element&&no(e,t)||n===X.processingInstruction||ht&&n===X.comment&&q(nh,e.data))},B=function(e,t){return e instanceof RegExp?q(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},io=function(e,t,n){if(!st[t]&&uo(t)&&B(ot.tagNameCheck,t))return!1;if(un&&!hn[t]&&!hn[lf(t)]){let t=v(e),r=_(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],g(e))}}return di(e),!0},ao=function(e,t,n,r){return e.length===0?t:t===n||t===r?sp(t):t},oo=function(e,t){return e===t||v(e)!==null?!1:(dn&&_i(e),sa(e),!0)},so=function(e,n){if(oa(e),to(M.beforeSanitizeElements,e,null),oo(e,n))return!0;if(ha(e))return di(e),!0;let r=F(w(e)),i=C(e);if(N=ao(M.uponSanitizeElement,N,it,en),to(M.uponSanitizeElement,e,{tagName:r,allowedTags:N}),oo(e,n))return!0;if(ro(e,r,i,n))return di(e),!0;if((st[r]||!(lt.tagCheck instanceof Function&&lt.tagCheck(r))&&!N[r])&&io(e,r,n))return!0;if(i===X.element&&!ui(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&q(rh,e.innerHTML))return di(e),!0;if(mt&&i===X.text){let n=e.textContent,r=z(n);n!==r&&(hd(t.removed,{element:e.cloneNode()}),e.textContent=r)}return to(M.afterSanitizeElements,e,null),oo(e,n)},co=function(e,t,r){if(ct[t]||R(t,e)||sn&&(t===`id`||t===`name`)&&(r in n||r in ni))return!1;let i=P[t]||lt.attributeCheck instanceof Function&&lt.attributeCheck(t,e);if(dt&&q(ge,t)||ut&&q(_e,t))return!0;if(!i)return uo(e)&&B(ot.tagNameCheck,e)&&B(ot.attributeNameCheck,t,e)||t===`is`&&ot.allowCustomizedBuiltInElements&&B(ot.tagNameCheck,r);if(tr[t])return!0;let a=ff(r,tt,``);return q(rt,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&pf(r,`data:`)===0&&_n[e]||ft&&!q(et,a)?!0:!r},lo=Y({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),uo=function(e){return!lo[lf(e)]&&q(nt,e)},fo=function(e,t,n,r){if(T&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return ce(r);case`TrustedScriptURL`:return O(r)}return r},po=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!ha(e)||(di(e),!1)}catch{return mi(t,e),!1}},mo=function(e,t){return ht&&q(ah,t)?!0:lf(e)===`attributename`&&pf(t,`href`)!==-1},ho=function(e,n){if(to(M.beforeSanitizeAttributes,e,null),oo(e,n))return;let r=re(e);if(!r||ha(e))return;P=ao(M.uponSanitizeAttribute,P,at,tn);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:P,forceKeepAttr:void 0},a=r.length,o=F(w(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=F(s),d=l,f=s===`value`?d:mf(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,to(M.uponSanitizeAttribute,e,i),f=i.attrValue,cn&&(u===`id`||u===`name`)&&pf(f,ln)!==0&&(mi(s,e,n),f=ln+f,p=!0),mo(s,f)?mi(s,e,n):i.forceKeepAttr||(i.keepAttr?!pt&&q(ih,f)?mi(s,e,n):(mt&&(f=z(f)),co(o,u,f)?(f=fo(o,u,c,f))!==d&&po(e,s,c,f)&&p&&md(t.removed):mi(s,e,n)):mi(s,e,n))}to(M.afterSanitizeAttributes,e,null),oo(e,n)},go=function(e,t){so(e,t),ho(e,t),_a(e.content)&&_o(e.content)},_o=function(e){let t=null,n=ua(e);for(to(M.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(to(M.uponSanitizeShadowNode,t,null),go(t,e),C(t)===X.element){let e=y(t);_a(e)&&(es(e),_o(e))}mt&&ma(e),to(M.afterSanitizeShadowDOM,e,null)},es=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){_o(e.shadow);continue}let n=e.node,r=C(n)===X.element,i=_(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=S?S(n):null;if(typeof e==`string`&&F(e)===`template`){let e=n.content;_a(e)&&t.push({node:e,shadow:null})}}if(r){let e=y(n);_a(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},ts=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if((sr=!e)&&(e=`<!-->`),typeof e!=`string`&&!eo(e)&&typeof(e=cp(e))!=`string`)throw rp(`dirty is not a string, aborting`);if(!t.isSupported)return e;_t?(N=en,P=tn):ii(n),ti=ei,t.removed=[];let c=dn&&typeof e!=`string`&&eo(e),l=[],u=fn,d=pn;if(c){ca(e),l=ea(e);let t=w(e);if(typeof t==`string`){let n=F(t);if(!N[n]||st[n])throw ia(e,l),rp(`root node is forbidden and cannot be sanitized in-place`)}if(ha(e))throw ia(e,l),rp(`root node is clobbered and cannot be sanitized in-place`);fn=tf(),pn=of()}else if(eo(e)){i=la(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===X.element&&ne(a)===ar;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),es(i)}else{if(!rn&&!mt&&!gt&&e.indexOf(`<`)===-1)return D(e);if(!(i=la(e)))return rn?null:on?E:``}i&&nn&&di(i.firstChild);let f=c?e:i,p=null;try{c&&(p=ta(l),es(e));let t=ua(f);for(;o=t.nextNode();)go(o,f);c&&aa(e,l)}catch(t){throw c&&ia(e,l),t}finally{p&&na(p),fn=u,pn=d}if(c){if(I(e,l))throw rp(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return mt&&da(e),e}if(rn){if(mt&&da(i),an)for(s=de.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(P.shadowroot||P.shadowrootmode)&&(s=fe.call(r,s,!0)),s}mt&&ma(i);let m=gt?i.outerHTML:i.innerHTML;return gt&&N[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&q(gm,i.ownerDocument.doctype.name)&&(m=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+m),D(m)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=ti,i=N,a=P,o=t.removed;ti=null;try{return ts(e,n)}finally{ti=r,r&&(_t||ii(r),N=i,P=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};ii(e),_t=!0,en=N,tn=P},t.clearConfig=function(){ei=null,_t=!1,en=null,tn=null,T=ie,E=``},t.isValidAttribute=function(e,t,n){ei||ii({});let r=F(e),i=F(t);return typeof n==`string`&&(mo(t,n)||!pt&&q(ih,n))?!1:co(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&K(M,e)&&hd(M[e],t)},t.removeHook=function(e,t){if(K(M,e)){if(t!==void 0){let n=pd(M[e],t);return n===-1?void 0:_d(M[e],n,1)[0]}return md(M[e])}},t.removeHooks=function(e){K(M,e)&&(M[e]=[])},t.removeAllHooks=function(){M=fh()},t}var gh=hh();function _h(e){return gh.sanitize(e,{ALLOWED_TAGS:`p.div.span.br.strong.b.em.i.u.s.a.code.pre.h1.h2.h3.h4.h5.h6.ul.ol.li.blockquote.table.thead.tbody.tr.th.td.img.canvas.button.input.select.option.label.aside.section.details.summary`.split(`.`),ALLOWED_ATTR:`class.id.href.target.rel.src.alt.title.width.height.type.value.checked.selected.disabled.min.max.step.placeholder.data-command.data-command-template.data-setting-type.data-color-var.data-theme.data-settings-panel.data-graph.data-graph-src.data-graph-theme.data-graph-initialized.data-graph-error.data-speed.data-density.data-pattern.data-accent-color.data-dim-color.style.open.role.aria-label.aria-labelledby.aria-describedby.aria-valuemin.aria-valuemax.aria-valuenow.aria-valuetext.aria-live.aria-atomic.aria-current`.split(`.`),RETURN_DOM:!1,RETURN_DOM_FRAGMENT:!1})}var eg=class{headerElement;constructor(e){this.headerElement=e,this.render(),this.setupClickHandler()}render(){let e=mu.generateHeader(),t=mu.getTagline();this.headerElement.innerHTML=_h(`
      <div class="header-prompt">$ whoami | figlet | lolcat</div>
      <div class="header-ascii">
        <pre class="header-ascii-text header-clickable">${e}</pre>
      </div>
      <p class="header-tagline">${t}</p>
    `)}setupClickHandler(){this.headerElement.addEventListener(`click`,e=>{let t=e.target;if(t.classList.contains(`header-clickable`)||t.closest(`.header-clickable`)){let e=new CustomEvent(`terminal-command`,{detail:`clear`,bubbles:!0});document.dispatchEvent(e)}})}},tg=class{navLinksElement;onCommandClick;activeCommand=null;constructor(e,t){this.navLinksElement=e,this.onCommandClick=t}setItems(e){this.navLinksElement.innerHTML=``,e.forEach(e=>{let t=document.createElement(`button`);t.className=`nav-link`,t.type=`button`,t.textContent=e.label,t.setAttribute(`data-command`,e.command),t.setAttribute(`aria-label`,`Navigate to ${e.label}`),t.addEventListener(`click`,()=>{this.onCommandClick(e.command)}),this.navLinksElement.appendChild(t)})}addItem(e){let t=document.createElement(`button`);t.className=`nav-link`,t.type=`button`,t.textContent=e.label,t.setAttribute(`data-command`,e.command),t.setAttribute(`aria-label`,`Navigate to ${e.label}`),t.addEventListener(`click`,()=>{this.onCommandClick(e.command)}),this.navLinksElement.appendChild(t)}clear(){this.navLinksElement.innerHTML=``}setActiveItem(e){this.activeCommand=e,this.navLinksElement.querySelectorAll(`button[data-command]`).forEach(e=>{e.removeAttribute(`aria-current`)});let t=this.navLinksElement.querySelector(`button[data-command="${e}"]`);t&&t.setAttribute(`aria-current`,`page`)}getActiveCommand(){return this.activeCommand}};function ng(){document.querySelectorAll(`a.email-protected`).forEach(e=>{if(e.dataset.protected===`true`)return;let t=e.dataset.user,n=e.dataset.domain;!t||!n?console.warn(`Email link missing data-user or data-domain attributes`,e):(e.dataset.protected=`true`,e.addEventListener(`click`,e=>{e.preventDefault();let r=`mailto:${t}@${n}`;window.location.href=r}),e.addEventListener(`keydown`,e=>{if(e.key===`Enter`||e.key===` `){e.preventDefault();let r=`mailto:${t}@${n}`;window.location.href=r}}),e.hasAttribute(`tabindex`)||e.setAttribute(`tabindex`,`0`))})}var rg=class{envVarManager;constructor(e){this.envVarManager=e}format(e,t){let n=e;return this.envVarManager&&(n=this.envVarManager.expandVariables(n)),n=this.expandBashEscapes(n,t),n=this.expandCustomTokens(n,t)}expandBashEscapes(e,t){let n=e;return n=n.replace(/\\u/g,t.user),n=n.replace(/\\h/g,this.getShortHostname(t.hostname)),n=n.replace(/\\H/g,t.hostname),n=n.replace(/\\w/g,t.shortPwd),n=n.replace(/\\W/g,t.lastDir),n=n.replace(/\\\$/g,t.isRoot?`#`:`$`),n=n.replace(/\\d/g,this.getDate()),n=n.replace(/\\t/g,this.getTime24()),n=n.replace(/\\T/g,this.getTime12()),n=n.replace(/\\A/g,this.getTimeShort()),n=n.replace(/\\@/g,this.getTimeAMPM()),t.historyNumber!==void 0&&(n=n.replace(/\\!/g,String(t.historyNumber))),t.commandNumber!==void 0&&(n=n.replace(/\\#/g,String(t.commandNumber))),n=n.replace(/\\\\/g,`\\`),n=n.replace(/\\n/g,`
`)}expandCustomTokens(e,t){let n=e;return n=n.replace(/\{user\}/g,t.user),n=n.replace(/\{hostname\}/g,t.hostname),n=n.replace(/\{path\}/g,t.shortPwd),n=n.replace(/\{lastdir\}/g,t.lastDir),n=n.replace(/\{pwd\}/g,t.pwd)}getShortHostname(e){let t=e.indexOf(`.`);return t>0?e.substring(0,t):e}getDate(){let e=new Date;return`${[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`][e.getDay()]} ${[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`][e.getMonth()]} ${String(e.getDate()).padStart(2,`0`)}`}getTime24(){let e=new Date;return`${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}:${String(e.getSeconds()).padStart(2,`0`)}`}getTime12(){let e=new Date,t=e.getHours(),n=t>=12?`PM`:`AM`;return t=t%12||12,`${String(t).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}:${String(e.getSeconds()).padStart(2,`0`)} ${n}`}getTimeShort(){let e=new Date;return`${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}`}getTimeAMPM(){let e=new Date,t=e.getHours(),n=t>=12?`PM`:`AM`;return t=t%12||12,`${String(t).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)} ${n}`}static getLastDir(e){if(e===`/`)return`/`;if(e===`~`||e===``)return`~`;let t=e.split(`/`).filter(e=>e&&e!==`~`);return t.length>0?t[t.length-1]:`~`}},ig=[`terminal-header`,`terminal-nav`,`terminal-input-line`],ag=[`keydown`,`click`,`touchstart`,`wheel`],og=class{runExitCommand;active=!1;exitHandler=null;exitCommand=null;constructor(e){this.runExitCommand=e}enter(e,t){this.active||(this.active=!0,this.exitCommand=e??null,this.setChromeHidden(!0),this.exitHandler=()=>this.exit(),setTimeout(()=>{if(this.active&&this.exitHandler)for(let e of ag)document.addEventListener(e,this.exitHandler,{once:!0})},100),t!==void 0&&setTimeout(()=>this.exit(),t))}reset(){this.active=!1,this.exitCommand=null,this.removeListeners()}exit(){if(!this.active)return;this.active=!1;let e=this.exitCommand;this.exitCommand=null,this.setChromeHidden(!1),this.removeListeners(),e&&setTimeout(()=>this.runExitCommand(e),100)}removeListeners(){if(this.exitHandler){for(let e of ag)document.removeEventListener(e,this.exitHandler);this.exitHandler=null}}setChromeHidden(e){for(let t of ig)document.getElementById(t)?.classList.toggle(`fullscreen-hidden`,e)}},sg=class{deps;constructor(e){this.deps=e,document.addEventListener(`terminal-command`,e=>{let t=e;this.deps.executeCommand(t.detail)}),document.addEventListener(`click`,e=>this.handleClick(e)),document.addEventListener(`change`,e=>this.handleChange(e)),document.addEventListener(`input`,e=>this.handleInput(e)),document.addEventListener(`settings-changed`,()=>{this.refreshPanels(),this.deps.onSettingsChanged()})}handleClick(e){let t=e.target;if(t.closest(`[data-command]`)&&!t.closest(`.nav-link`)){let n=t.closest(`[data-command]`),r=n.getAttribute(`data-command`);if(!r)return;n.tagName===`A`&&e.preventDefault();let i=this.deps.getRouter();if(i){let e=i.getPathForCommand(r);if(e){i.navigate(e,!1);return}}this.deps.executeCommand(r)}}handleChange(e){let t=e.target,n=t.getAttribute(`data-command-template`),r=t.getAttribute(`data-setting-type`);if(!n)return;let i=``;t instanceof HTMLInputElement&&t.type===`checkbox`?i=`${n} ${t.checked?`on`:`off`}`:t instanceof HTMLInputElement&&t.type===`color`||t instanceof HTMLInputElement&&t.type===`range`?i=`${n} ${t.value}`:t instanceof HTMLSelectElement&&(i=r===`font-family`?`${n} "${t.value}"`:`${n} ${t.value}`),i&&this.deps.executeCommand(i)}handleInput(e){let t=e.target;if(t.type!==`range`)return;let n=t.getAttribute(`data-setting-type`);if(n===`font-size`){let e=document.getElementById(`font-size-value`);e&&(e.textContent=`${t.value}px`)}else if(n===`animation-speed`){let e=document.getElementById(`animation-speed-value`);e&&(e.textContent=`${t.value}x`)}}refreshPanels(){let{settingsManager:e,themeManager:t}=this.deps;if(!e||!t)return;let n=document.querySelectorAll(`[data-settings-panel]`);if(n.length===0)return;let r=Array.from(n).some(e=>e.contains(document.activeElement)),i=rs(e,t);n.forEach(e=>{e.innerHTML=_h(i.replace(`<aside class="settings-panel" role="complementary" aria-label="Terminal settings" data-settings-panel="true">`,``).replace(/<\/aside>$/,``))}),r&&n[0].querySelector(`button, input, select`)?.focus()}focusPanelIfPresent(){setTimeout(()=>{(document.querySelector(`[data-settings-panel]`)?.querySelector(`button, input, select`))?.focus()},0)}},cg=class{inputElement;promptElement;history=[];historyIndex=-1;currentInput=``;availableCommands=[];fileSystem;constructor(e,t){this.inputElement=e,this.promptElement=t,this.setupEventListeners()}setupEventListeners(){this.inputElement.addEventListener(`keydown`,e=>this.handleKeyDown(e))}handleKeyDown(e){switch(e.key){case`ArrowUp`:e.preventDefault(),this.navigateHistory(`up`);break;case`ArrowDown`:e.preventDefault(),this.navigateHistory(`down`);break;case`Tab`:if(e.shiftKey||this.inputElement.value.trim()===``)return;e.preventDefault(),this.handleTabCompletion()}}navigateHistory(e){this.history.length!==0&&(this.historyIndex===-1&&(this.currentInput=this.inputElement.value),e===`up`?this.historyIndex<this.history.length-1&&(this.historyIndex++,this.inputElement.value=this.history[this.history.length-1-this.historyIndex]):this.historyIndex>0?(this.historyIndex--,this.inputElement.value=this.history[this.history.length-1-this.historyIndex]):this.historyIndex===0&&(this.historyIndex=-1,this.inputElement.value=this.currentInput))}handleTabCompletion(){let e=this.inputElement.value;if(!e)return;let t=e.split(/\s+/);t.length===1?this.completeCommand(e.trim()):this.completeFilePath(t)}completeCommand(e){let t=this.availableCommands.filter(t=>t.startsWith(e.toLowerCase()));if(t.length===1)this.inputElement.value=t[0];else if(t.length>1){let n=this.findCommonPrefix(t);n.length>e.length&&(this.inputElement.value=n)}}completeFilePath(e){if(!this.fileSystem)return;let t=e[e.length-1],n=e.slice(0,-1).join(` `),r=this.fileSystem.getCurrentPath(),i=t,a=t.lastIndexOf(`/`);if(a!==-1){let e=t.substring(0,a+1);i=t.substring(a+1),r=e.startsWith(`/`)?e:this.resolvePath(this.fileSystem.getCurrentPath(),e)}try{if(!this.fileSystem.exists(r)||!this.fileSystem.isDirectory(r))return;let e=this.fileSystem.list(r).filter(e=>e.toLowerCase().startsWith(i.toLowerCase()));if(e.length===0)return;let o=this.findCommonPrefix(e),s;if(s=a===-1?o:t.substring(0,a+1)+o,e.length===1){let t=this.resolvePath(r,e[0]);this.fileSystem.isDirectory(t)&&(s+=`/`)}this.inputElement.value=n+(n?` `:``)+s}catch{}}resolvePath(e,t){if(t.startsWith(`/`))return t;let n=e.split(`/`).filter(e=>e),r=t.split(`/`).filter(e=>e);for(let e of r)e===`..`?n.pop():e!==`.`&&n.push(e);return`/`+n.join(`/`)}findCommonPrefix(e){if(e.length===0)return``;if(e.length===1)return e[0];let t=e[0];for(let n=1;n<e.length;n++)for(;!e[n].startsWith(t);)if((t=t.substring(0,t.length-1))===``)return``;return t}addToHistory(e){e.trim()&&(this.history.push(e),this.historyIndex=-1,this.currentInput=``)}getValue(){return this.inputElement.value}clear(){this.inputElement.value=``,this.currentInput=``,this.historyIndex=-1}focus(e=!1){(e||!this.isMobileDevice())&&this.inputElement.focus({preventScroll:!0})}isMobileDevice(){return`ontouchstart`in window||navigator.maxTouchPoints>0||window.matchMedia(`(max-width: 768px)`).matches}setPrompt(e){this.promptElement.textContent=e}setAvailableCommands(e){this.availableCommands=e}setFileSystem(e){this.fileSystem=e}setInputType(e){this.inputElement.type=e}getHistory(){return[...this.history]}onSubmit(e){this.inputElement.addEventListener(`keydown`,t=>{t.key===`Enter`&&e(this.getValue())})}},lg=class{outputElement;inputLineElement;screensaverElements=[];isScreensaverOutput=!1;constructor(e){this.outputElement=e,this.inputLineElement=document.getElementById(`terminal-input-line`)}startScreensaverOutput(){this.screensaverElements=[],this.isScreensaverOutput=!0}writeLine(e,t,n){let r=document.createElement(`div`);r.className=`output-line`+(t?` ${t}`:``),r.textContent=e,this.inputLineElement?.parentElement===this.outputElement?this.outputElement.insertBefore(r,this.inputLineElement):this.outputElement.appendChild(r),n&&n()}write(e,t,n){let r=e.split(`
`);r.forEach((e,n)=>{(n<r.length-1||e)&&this.writeLine(e,t)}),n&&n()}writeHTML(e,t){let n=document.createElement(`div`);n.className=`output-line`,n.innerHTML=_h(e),this.isScreensaverOutput&&=(this.screensaverElements.push(n),!1),this.inputLineElement?.parentElement===this.outputElement?this.outputElement.insertBefore(n,this.inputLineElement):this.outputElement.appendChild(n),t&&t()}writeError(e,t){let n=e.split(`
`);n.forEach((e,r)=>{if(r<n.length-1||e){let n=document.createElement(`div`);n.className=`output-line output-error`,n.textContent=e;let i=`error-${Date.now()}-${r}`;if(n.id=i,n.setAttribute(`role`,`alert`),t&&r===0){let e=document.getElementById(t);if(e){let t=e.getAttribute(`aria-describedby`);t?e.setAttribute(`aria-describedby`,`${t} ${i}`):e.setAttribute(`aria-describedby`,i)}}this.inputLineElement?.parentElement===this.outputElement?this.outputElement.insertBefore(n,this.inputLineElement):this.outputElement.appendChild(n)}}),this.scrollToBottom()}writeCommand(e,t,n){let r=document.createElement(`div`);r.className=`output-line`;let i=document.createElement(`span`);i.style.color=`var(--terminal-accent)`,i.textContent=e;let a=document.createElement(`span`);a.textContent=t,r.appendChild(i),r.appendChild(a),this.isScreensaverOutput&&this.screensaverElements.push(r),this.inputLineElement?.parentElement===this.outputElement?this.outputElement.insertBefore(r,this.inputLineElement):this.outputElement.appendChild(r),n&&n()}clear(){Array.from(this.outputElement.children).forEach(e=>{e.id!==`terminal-input-line`&&e.remove()})}clearScreensaverOutput(){this.screensaverElements.forEach(e=>{e.parentElement&&e.remove()}),this.screensaverElements=[],this.isScreensaverOutput=!1}scrollToBottom(){let e=this.outputElement.parentElement;e&&(e.scrollTop=e.scrollHeight)}scrollToCommand(){let e=this.outputElement.querySelectorAll(`.output-line`);e.length>=2?e[e.length-2].scrollIntoView({behavior:`instant`,block:`start`}):e.length===1?e[0].scrollIntoView({behavior:`instant`,block:`start`}):this.scrollToBottom()}performScrollBehavior(e){requestAnimationFrame(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{setTimeout(()=>{e===`top`?this.scrollToCommand():this.scrollToBottom()},50)})})})}},ug=class{dispatcher;executor;settingsManager;themeManager;envVarManager;input;output;username=A.username;hostname=A.domain;currentPath=`~`;promptFormatter;router;screensaverManager;inputInterceptor=null;fullscreen;settingsUI;constructor(e,t,n,r,i){this.dispatcher=e,this.executor=t,this.settingsManager=n,this.themeManager=r,this.envVarManager=i;let a=document.getElementById(`terminal-output`),o=document.getElementById(`terminal-input`),s=document.getElementById(`terminal-prompt`);if(!a||!o||!s)throw Error(`Required terminal elements not found`);this.output=new lg(a),this.input=new cg(o,s),this.promptFormatter=new rg(i),this.fullscreen=new og(e=>void this.executeCommand(e,!0)),this.settingsUI=new sg({settingsManager:this.settingsManager,themeManager:this.themeManager,executeCommand:e=>void this.executeCommand(e,!1),getRouter:()=>this.router,onSettingsChanged:()=>{this.updatePrompt(),this.screensaverManager?.handleSettingsChange()}}),this.setupInputHandler(),this.setupClickHandler(a),this.setupKeyboardHandlers(),this.setupMobileViewportHandler(),this.updatePrompt()}setupClickHandler(e){e.addEventListener(`click`,e=>{let t=window.getSelection();t&&t.toString().length>0||e.target.closest(`svg, button, a, input, select, textarea, [data-graph], [data-graph-src], .graph-container`)||this.input.focus(!0)})}setupKeyboardHandlers(){document.addEventListener(`keydown`,e=>{if(e.key===`Escape`){let t=document.querySelectorAll(`[data-settings-panel]`);if(t.length>0){let n=document.activeElement;n&&t[0].contains(n)&&(e.preventDefault(),this.input.focus(!0))}}})}setupMobileViewportHandler(){if(!window.visualViewport)return;let e=window.visualViewport.height;window.visualViewport.addEventListener(`resize`,()=>{let t=window.visualViewport.height;t>e&&this.scrollToHeader(),e=t})}scrollToHeader(){requestAnimationFrame(()=>{let e=document.getElementById(`terminal-header`);e?e.scrollIntoView({behavior:`smooth`,block:`start`}):window.scrollTo({top:0,behavior:`smooth`})})}setupInputHandler(){this.input.onSubmit(async e=>{if(this.inputInterceptor){let t=this.inputInterceptor;this.inputInterceptor=null,this.input.clear(),await t(e.trim()),setTimeout(()=>this.input.focus(!0),100);return}let t=e.trim();if(this.input.clear(),this.output.writeCommand(this.getPromptString(),t),this.input.addToHistory(t),t){let e=await this.executor.execute(t);this.displayResult(e),this.router&&this.router.syncUrlToCommand(t)}setTimeout(()=>{this.input.focus(!0)},100)})}displayResult(e){if(e.clearBefore&&this.output.clear(),e.fullscreen&&this.fullscreen.enter(e.fullscreenExitCommand,e.fullscreenDuration),e.output===fe.CLEAR_SCREEN?(this.output.clear(),this.router&&window.location.pathname!==`/`&&window.history.pushState({},``,`/`)):e.output&&!e.raw&&(e.error?this.output.writeError(e.output):e.html?(this.output.writeHTML(e.output,()=>{typeof window.initializeGraphs==`function`&&window.initializeGraphs(),ng(),this.output.performScrollBehavior(e.scrollBehavior)}),this.settingsUI.focusPanelIfPresent()):this.output.write(e.output,void 0,()=>{this.output.performScrollBehavior(e.scrollBehavior)})),e.scheduledCommand){let{command:t,delayMs:n,clearBefore:r}=e.scheduledCommand;setTimeout(()=>{this.fullscreen.reset(),r&&this.output.clear(),this.executeCommand(t,!0)},n)}}getPromptString(){let e={user:this.username,hostname:this.hostname,pwd:this.envVarManager?.getVariable(`PWD`)??this.currentPath,shortPwd:this.currentPath,lastDir:rg.getLastDir(this.currentPath),isRoot:this.username===`root`},t=this.settingsManager?.getSetting(`prompt`)?.format??`\\u@\\h:\\W\\$ `;return this.promptFormatter.format(t,e)}updatePrompt(){this.input.setPrompt(this.getPromptString())}registerCommand(e){this.dispatcher.registerCommand(e),this.input.setAvailableCommands(this.dispatcher.getCommandNames())}registerCommands(e){e.forEach(e=>this.registerCommand(e))}setFileSystem(e){this.input.setFileSystem(e)}writeWelcome(e){this.output.write(e,void 0,()=>{this.output.performScrollBehavior()})}setUsername(e){this.username=e,this.updatePrompt()}getUsername(){return this.username}setCurrentPath(e){this.currentPath=e,this.updatePrompt()}setInputInterceptor(e){this.inputInterceptor=e}writeOutput(e){this.output.write(e)}writeError(e){this.output.writeError(e)}showResult(e){this.displayResult(e)}setInputLineVisible(e){let t=document.getElementById(`terminal-input-line`);t&&(t.style.display=e?``:`none`)}focus(e=!1){this.input.focus(e)}getInput(){return this.input}getOutput(){return this.output}stopScreensaverAnimations(){ne(),S()}clearScreensaver(){this.stopScreensaverAnimations(),this.output.clearScreensaverOutput()}setRouter(e){this.router=e}setScreensaverManager(e){this.screensaverManager=e}async executeCommand(e,t=!1){if(t&&this.output.clear(),this.output.writeCommand(this.getPromptString(),e),this.input.addToHistory(e),e.trim()){let t=await this.executor.execute(e);this.displayResult(t)}this.input.clear(),this.input.focus()}},dg=class{aliases=new Map;fileSystem;aliasFilePath=j.CONFIG_ALIASES;defaultAliases=new Map([[`ll`,`ls -alh`]]);constructor(e){this.fileSystem=e,this.loadDefaultAliases(),this.loadAliases()}loadDefaultAliases(){this.defaultAliases.forEach((e,t)=>{this.aliases.set(t,e)})}loadAliases(){try{this.fileSystem.exists(this.aliasFilePath)&&this.fileSystem.isFile(this.aliasFilePath)&&this.fileSystem.readFile(this.aliasFilePath).split(`
`).filter(e=>e.trim()).forEach(e=>{let t=/^alias\s+(\S+)='(.+)'$/.exec(e);t&&this.aliases.set(t[1],t[2])})}catch{}}saveAliases(){let e=Array.from(this.aliases.entries()).map(([e,t])=>`alias ${e}='${t}'`),t=e.join(`
`)+(e.length>0?`
`:``);try{this.fileSystem.writeFile(this.aliasFilePath,t)}catch(e){throw Error(`Failed to save aliases: ${e instanceof Error?e.message:String(e)}`,{cause:e})}}setAlias(e,t){if(!/^[a-zA-Z_][a-zA-Z0-9_-]*$/.test(e))throw Error(`Invalid alias name: ${e}`);this.aliases.set(e,t),this.saveAliases()}removeAlias(e){let t=this.aliases.has(e);return t&&(this.aliases.delete(e),this.saveAliases()),t}getAlias(e){return this.aliases.get(e)}getAllAliases(){return new Map(this.aliases)}isDefaultAlias(e){return this.defaultAliases.has(e)}resolve(e){let t=/^(\S+)/.exec(e);if(!t)return e;let n=t[1],r=this.aliases.get(n);if(r){let t=e.replace(/^(\S+)/,r);return this.resolveRecursive(t,10)}return e}resolveRecursive(e,t){if(t<=0)return e;let n=/^(\S+)/.exec(e);if(!n)return e;let r=n[1],i=this.aliases.get(r);if(i){let n=e.replace(/^(\S+)/,i);return this.resolveRecursive(n,t-1)}return e}},fg=class{static parse(e){let t=e.trim();if(!t)return{command:``,args:[],raw:e};let n=this.splitCommand(t);return{command:n[0]?.toLowerCase()||``,args:n.slice(1),raw:e}}static splitCommand(e){let t=[],n=``,r=!1,i=``,a=!1;for(let o of e)o===`\\`&&!a?a=!0:a?(n+=o,a=!1):(o===`"`||o===`'`)&&!r?(r=!0,i=o):o===i&&r?(r=!1,i=``):o===` `&&!r?n&&=(t.push(n),``):n+=o;return n&&t.push(n),t}},pg=class extends Error{constructor(e){super(e),this.name=`AppError`,Error.captureStackTrace&&Error.captureStackTrace(this,this.constructor)}},Z=class extends pg{constructor(e){super(e),this.name=`FileSystemError`}},mg=class extends pg{constructor(e){super(`Command not found: ${e}`),this.name=`CommandNotFoundError`}},hg=class{static parse(e){let t=[],n=``,r=!1,i=``;for(let a=0;a<e.length;a++){let o=e[a],s=a>0?e[a-1]:``;if((o===`"`||o===`'`)&&s!==`\\`)r?o===i&&(r=!1,i=``):(r=!0,i=o),n+=o;else if(o===`|`&&!r){let e=n.trim();e&&t.push(e),n=``}else n+=o}let a=n.trim();return a&&t.push(a),t}static hasPipe(e){let t=!1,n=``;for(let r=0;r<e.length;r++){let i=e[r],a=r>0?e[r-1]:``;if((i===`"`||i===`'`)&&a!==`\\`)t?i===n&&(t=!1,n=``):(t=!0,n=i);else if(i===`|`&&!t)return!0}return!1}},gg=class{commands=new Map;registerCommand(e){this.commands.set(e.name.toLowerCase(),e),e.aliases&&e.aliases.forEach(t=>{this.commands.set(t.toLowerCase(),e)})}unregisterCommand(e){let t=e.toLowerCase(),n=this.commands.get(t);return n?(this.commands.delete(n.name.toLowerCase()),this.commands.forEach((e,t)=>{e===n&&this.commands.delete(t)}),!0):!1}async dispatch(e){let t=fg.parse(e);if(!t.command)return{output:``};let n=this.commands.get(t.command);if(!n)return{output:`${new mg(t.command).message}
Type 'help' for available commands.`,error:!0};try{return await n.execute(t.args)}catch(e){return e instanceof pg?{output:e.message,error:!0}:e instanceof Error?{output:`Error: ${e.message}`,error:!0}:{output:`An unknown error occurred.`,error:!0}}}async dispatchPipeline(e){let t=hg.parse(e);if(t.length===0)return{output:``};let n={output:``};for(let e=0;e<t.length;e++){let r=t[e],i=e===0?void 0:n.output,a=fg.parse(r);if(!a.command)return{output:``};let o=this.commands.get(a.command);if(!o)return{output:`Command not found: ${a.command}
Type 'help' for available commands.`,error:!0};try{if((n=await o.execute(a.args,i)).error)return n}catch(e){return e instanceof pg?{output:e.message,error:!0}:e instanceof Error?{output:`Error: ${e.message}`,error:!0}:{output:`An unknown error occurred.`,error:!0}}}return n}getCommands(){let e=new Map;return this.commands.forEach((t,n)=>{t.name===n&&e.set(n,t)}),Array.from(e.values())}getCommandNames(){return Array.from(this.commands.keys())}},_g=class{dispatcher;aliasManager;envVarManager;constructor(e,t,n){this.dispatcher=e,this.aliasManager=t,this.envVarManager=n}async execute(e){let t=e.trim(),n;if(!t)return{output:``};n=hg.hasPipe(t)?hg.parse(t).map(e=>this.aliasManager.resolve(e.trim())).join(` | `):this.aliasManager.resolve(t);let r=this.envVarManager?this.envVarManager.expandVariables(n):n;return hg.hasPipe(r)?await this.dispatcher.dispatchPipeline(r):await this.dispatcher.dispatch(r)}},e_=class{platformVars=new Map;userVars=new Map;fileSystem;constructor(e,t,n){this.fileSystem=e,this.initializePlatformVariables(t,n),this.loadUserVariables()}initializePlatformVariables(e,t){let n=`/home/${e}`;this.platformVars.set(`HOME`,n),this.platformVars.set(`USER`,e),this.platformVars.set(`LOGNAME`,e),this.platformVars.set(`HOSTNAME`,t),this.platformVars.set(`PWD`,n),this.platformVars.set(`OLDPWD`,``),this.platformVars.set(`SHELL`,`/bin/dcsh`),this.platformVars.set(`PATH`,`/usr/local/bin:/usr/bin:/bin`),this.platformVars.set(`TERM`,`xterm-256color`)}loadUserVariables(){try{let e=localStorage.getItem(M.ENVIRONMENT);if(e){let t=JSON.parse(e);Object.entries(t).forEach(([e,t])=>{this.userVars.set(e,t)})}this.syncToFileSystem()}catch(e){console.warn(`Failed to load environment variables from localStorage:`,e)}}saveUserVariables(){try{let e={};this.userVars.forEach((t,n)=>{e[n]=t}),localStorage.setItem(M.ENVIRONMENT,JSON.stringify(e)),this.syncToFileSystem()}catch(e){console.warn(`Failed to save environment variables to localStorage:`,e)}}syncToFileSystem(){try{let e=[];e.push(`# Environment Variables`),e.push(`# Platform variables (read-only):`),this.platformVars.forEach((t,n)=>{e.push(`${n}=${t}`)}),this.userVars.size>0&&(e.push(``),e.push(`# User variables:`),this.userVars.forEach((t,n)=>{e.push(`export ${n}=${t}`)}));let t=e.join(`
`);this.fileSystem.writeFile(j.CONFIG_ENV,t)}catch(e){console.warn(`Failed to sync environment variables to filesystem:`,e)}}getVariable(e){return this.userVars.get(e)??this.platformVars.get(e)}setVariable(e,t){if(!/^[A-Z_][A-Z0-9_]*$/i.test(e))throw Error(`Invalid variable name: ${e}`);this.userVars.set(e,t),this.saveUserVariables()}updatePlatformVariable(e,t){this.platformVars.has(e)&&this.platformVars.set(e,t)}unsetVariable(e){this.userVars.delete(e)&&this.saveUserVariables()}getPlatformVariables(){return new Map(this.platformVars)}getUserVariables(){return new Map(this.userVars)}getAllVariables(){let e=new Map;return this.platformVars.forEach((t,n)=>{e.set(n,t)}),this.userVars.forEach((t,n)=>{e.set(n,t)}),e}expandVariables(e){let t=e;return t=t.replace(/\$\{([A-Z_][A-Z0-9_]*)\}/gi,(e,t)=>this.getVariable(t)??e),t=t.replace(/(?<!\\)\$([A-Z_][A-Z0-9_]*)/gi,(e,t)=>this.getVariable(t)??e),t=t.replace(/\\\$/g,`$`)}exportFormat(){let e=[];return this.getAllVariables().forEach((t,n)=>{e.push(`${n}=${t}`)}),e.sort()}},t_=t({default:()=>n_}),n_=`---
title: 'Building the Exact Graph Library I Needed'
date: '2025-09-20'
tags: ['open-source', 'visualization', 'typescript', 'ai-engineering', 'claude-code']
summary: 'Every graph library is either a massive toolkit or a heavyweight framework. I needed something specific: zero-dependency, SVG-based, force-directed, mobile-ready, under 30KB. So Claude Code and I built it in a week.'
---

Every graph visualization library makes the same trade-off. D3 (~90KB) gives you raw primitives and expects you to build everything yourself. Cytoscape (~170KB) gives you everything and expects you to carry the weight. I needed neither. I needed a focused, opinionated library that renders force-directed SVG graphs with touch support, dark mode, and nothing else. 28KB gzipped. Zero dependencies.

So I built <a href="https://github.com/darinc/svgnet" target="_blank" rel="noopener noreferrer">svgnet</a>. Check out the <a href="https://darinc.github.io/svgnet" target="_blank" rel="noopener noreferrer">project page</a>.

<div class="side-by-side-layout">
<div class="content-column">

## The Starting Point

A lunchtime prompt to Gemini Pro 2.5 produced a working prototype. SVG rendering, basic force-directed layout, functional but monolithic. It proved the concept: you don't need D3's entire ecosystem to draw nodes and edges.

That prototype became the specification. Over the next week, Claude Code and I rebuilt it into a production library through a series of deliberate engineering sprints. Not exploratory — directed. I made the architectural decisions, Claude handled the volume.

</div>
<div class="graph-column">

<div id="blog-graph-demo" class="graph-container" data-graph-src="/data/blog-graph-demo.json" style="width: 100%; height: 350px; border: 1px solid #333;"></div>

</div>
</div>

## Architecture Over Iteration

The prototype was a 1,500-line God Object. That's fine for a proof of concept. It's not fine for a library other people might use.

We broke it into a modular system: a physics engine, a renderer, an event bus, and a UI manager. Each component owns one concern. Dependency injection wires them together. The main class dropped by 70%.

Then we migrated the entire codebase to strict TypeScript, writing tests at every step. By the end of the first 24 hours of real work, we had 92 unit tests and a CI/CD pipeline.

## Hunting God Objects

AI-generated code has a specific failure mode: it loves God Objects. Claude Code built clean modules, but under pressure to ship features, several components bloated past 1,000 lines.

An audit prompt caught them all. We spent a full day on targeted decomposition:

- **3,300-line core class** → EventBus + dependency injection. 91% complexity reduction.
- **900-line renderer** → focused rendering managers. 78% reduction.
- **1,000-line event manager** → split by concern. 80% reduction.
- **800-line UI manager** → five focused components. 76% reduction.

The result: 466 passing tests across 38 modules. Every component testable in isolation.

## What You Get

svgnet does exactly what it's designed to do:

- **Force-directed layout** with configurable physics (damping, repulsion, attraction)
- **Multiple node shapes** — circle, rectangle, triangle, plus a factory pattern for custom shapes
- **Mobile-native** — pinch-zoom, drag, double-tap filtering. Not bolted on, built in.
- **Dark/light theming** via CSS custom properties
- **Layout persistence** — \`exportState()\` / \`importState()\` to save user arrangements
- **Directed and undirected edges** in the same graph, with optional arrowheads
- **28KB gzipped. Zero dependencies.**

If you need a general-purpose visualization toolkit, use D3. If you need a full graph analysis framework, use Cytoscape. If you need an opinionated, lightweight graph renderer that works on mobile — this is it.

## What AI-Assisted Engineering Actually Looks Like

There's no magic here. The week broke down into a pattern: I set the architectural direction, Claude Code executed at volume, I audited the output, we iterated.

The useful parts: TypeScript migration with tests at every step. Bulk API implementation. Consistent code style across 38 modules. The dangerous parts: God Objects, over-abstraction, feature creep. Every one of those required a human to catch and correct.

AI didn't replace the engineering. It compressed the timeline. A week of spare-time work, ~100 commits, and a library that does exactly one thing well.
`,r_=t({default:()=>i_}),i_=`---
title: 'A Love Letter to Developers (and the terminal)'
date: '2025-11-14'
tags: ['ai', 'claude-code', 'web-development', 'developers', 'terminal', 'craftsmanship', 'invention']
summary: "I'm an inventor and infra guy, not a front end developer. This is the story of how I built this complex terminal site by delegating the grunt work to an AI assistant.  It's a love letter to the global developer community whose collective code makes these new tools possible.  As of writing this blog post, this personal portfolio website has 1,218 unit tests which became the safety net for pure, creative speed."
---

Let's be clear: I build teams, infrastructure, and scale systems. I am _not_ a front end web developer. My days are spent on architecture and infrastructure, not CSS and DOM manipulation.

But I had this vision for my site: a perfect hommage to the terminal. A dual interface website that is both clickable _and also_ an emulated terminal with functioning command line.

In the past, a project like this would have died incomplete. I'd have gotten bogged down in a domain that isn't my specialty, and my vision would have stayed just a vision.

The fact that this site _exists_ is a testament to a new workflow. But more than that, this post is a love letter. **It's a love letter to all software developers**.

Why? Because these new AI coding assistants aren't magic. They are the distilled, collective knowledge of millions of the written human word and code written by developers. These models are trained on _our_ code, _our_ Stack Overflow answers, _our_ open source repositories, and _our_ best practices.

When I'm "pair programming" with an AI, I'm collaborating with a proxy for all developers and all of humanity. It's really incredible.

### Delegating the Grunt Work

I had the vision, but not the desire to spend weeks wrestling with DOM manipulation, CSS, and event listeners. This is the "grunt work" that, for me, can kill creative projects.

This is what I delegated to AI. I did not delegate the things I loved. I did not automate my job. I delegated the things that slow me down. I delegated the things that traditionally would have killed a side project like this.

My workflow became a high speed conversation. I spent my time on the _architecture_ and _invention_, while the AI handled the tedious implementation.

- **Me:** "I need a command parser and a virtual file system that can be hydrated from a JSON object."
- **AI:** _Generates the boilerplate and initial class structure in seconds._
- **Me:** "Great, works well. Now, write the \`ls\` command. Support flags like \`ls -al\`. Also add the \`tree\` command.
- **AI:** _Handles the implementation, including the async/await logic._
- **Me:** "Bug report: The command line flags can be together, seperate, or in any order."
- **AI:** _Goes about refactoring._
- **Me:** "Add comprehensive unit tests for the new features we just added."
- **AI:** _Writes a lot of unit tests._

I was able to stay in a state of pure creative flow, acting as the architect, while my "teammate", powered by all of you, did the work of a fast, expert front end developer.

### The 1,218-Test Safety Net

Now, let's talk about the **1,218 passing tests**. For a portfolio site, that's wonderfully absurd.

But here's the magic: _I didn't write any of them._ AI wrote the tests, I just guided and reviewed them. This was the second half of the "grunt work" delegation. My AI teammate, directed by me, built the safety net _while_ it built the features.

This changes _everything_ about the creative process. The 1,218 tests aren't a chore; they are the **engine of my creativity**. They give me a real time, instantaneous feedback loop.

I can try a crazy new feature, run \`npm test\`, and know _immediately_ if this latest change broke a core function. I can be an inventor because the AI is being the QA engineer. It's a high speed, high confidence workflow that I've never experienced before.

### A New Baseline for Creation

This workflow is what I'm truly excited about. It's a new baseline where:

- **Quality becomes the default**, not the aspiration.
- **Best practices are accessible** to everyone, not just senior engineers.
- **Iteration speed** increases without sacrificing craftsmanship.
- **Learning never stops** because every project teaches you something new.

This is my love letter to this new way of working. But really, it's a thank you note to the entire developer community. It's _your_ collective work that powers these tools.

You gave me the freedom to be a creator, an architect, and an inventor, even in a domain that isn't my specialty, all while ensuring the final product is built on a rock solid foundation.

Welcome to my terminal.

---

_Want to explore? Try typing \`help\` in the terminal above to see what this site can do._

_Want to really use AI? Ask it questions, ask it to review code and ask "What questions should I ask myself? What can I do to make this code better?"_
`,a_=t({default:()=>o_}),o_=`---
title: 'How We Trick Rocks Into Thinking'
date: '2025-11-15'
tags: ['computers', 'musings', 'memes', 'invention']
summary: 'A short meditation on the absurd marvel that is computing.  Tricking rocks to think by flattening them and adding lightning.  Exploring the tower of abstractions from physics to code.'
---

There's a meme that's been bouncing around the internet for years:

> "If you ever code something that feels like a hack but it works, just remember that a CPU is literally a rock that we tricked into thinking."

And then the follow-up:

> "Not to oversimplify: first you have to flatten the rock and put lightning inside it."

## The Marvel We Take for Granted

We take beach sand, purify it, flatten it into wafers, etch microscopic patterns onto it with light, dope it with impurities, and then run electricity through it in very specific patterns.

And, almost magically, this creates circuits that:

- Run programs, apps, cars, elevators, planes, rockets, and power plants.
- Encapsulate data into packets and send them across radio waves
- Connect billions of people across the planet
- Augment our abilities
- Store our memories
- Simulate entire universes
- Generate art, music, and conversations
- Help us land robots on other planets

## The Stack of Marvels

Every time you write code, you're standing on top of the most ridiculous tower of abstractions:

1. **Physics** - electrons moving through silicon
2. **Transistors** - switches made from semiconductor magic
3. **Logic gates** - AND, OR, NOT built from transistors
4. **CPU instructions** - arithmetic and memory operations
5. **Assembly** - human-readable machine code
6. **Operating systems** - managing the chaos
7. **High-level languages** - C, Java, Go, Python, Javascript, TypeScript, Rust
8. **Frameworks** - abstractions on abstractions
9. **Your code** - solving real problems

And at the very bottom? Rocks with lightning in them.

## Why This Still Matters

In our day-to-day work, we deal with bugs, deadlines, technical debt, and production incidents. We can get frustrated when things don't work. We can take for granted the commands and code we type onto our keyboards somehow influences this entire stack of "turtles all the way to down" make pixels appear on a screen and for machines to follow our instructions.

But sometimes it's worth stepping back and appreciating the sheer _impossibility_ of what we do.

The next time you're dealing with a production incident, or debugging a gnarly issue at 11 PM, or refactoring legacy code, or wrestling with a complex algorithm, remember:

You're not just pushing electrons around.

You're instructing thinking rocks to do work.

And that's pretty damn magical.

---

_P.S. Yes, modern CPUs are made from highly purified silicon with intricate manufacturing processes involving photolithography, chemical vapor deposition, ion implantation, and other incredibly sophisticated techniques. Check out this video! <a href="https://www.youtube.com/watch?v=9RZreu5z_Gc" target="_blank" rel="noopener noreferrer">ASML lithography</a>. At the end of the day? We flattened some rocks and put lightning in them. And they think._
`,s_=t({default:()=>c_}),c_=`---
title: '1337 Unit Tests: Leet Status Unlocked'
date: '2025-11-23'
tags: ['testing', 'claude-code', 'craftsmanship', 'fun', 'developer-experience']
summary: 'I had 1,333 unit tests. I needed exactly 4 more to achieve leet status. Claude Code delivered with surgical precision.'
---

I have a problem. I have an absurd number of unit tests. **1,333**, to be precise.

![Starting from 1,333 unit tests](/images/blog/add-exactly-4-more-unit-tests/1333-unit-tests.png)

But this is an 'off by 4 error'. The opportunity to reach 'leet' tester status is just 4 unit tests away

## The Ask

Time to task Claude Code to write exactly 4 more unit tests. No less, no more. (It would have been epic if the number of the counting shall be three... but I can only ask the universe for so much nerd convergence.)

I gave Claude Code a very specific mission: add exactly 4 unit tests. No more, no less.

![Asking Claude Code to add exactly 4 unit tests](/images/blog/add-exactly-4-more-unit-tests/claude-add-exactly-4-unit-tests.png)

## Achievement Unlocked

![Exactly 1,337 unit tests achieved](/images/blog/add-exactly-4-more-unit-tests/1337-unit-tests.png)

**1,337 passing tests.**

Leet status: achieved.

## Why This Matters

Is this absurd? Absolutely.

Is it unnecessary? Completely.

In my [love letter to developers](/blog/2025-11-14-a-love-letter-to-developers-and-the-terminal), I talked about how AI gives us a safety net that enables pure creative speed. This is the flip side: it also enables pure creative _joy_.

I can ask for exactly 4 tests, and get exactly 4 tests. I can pursue absurd goals just for the craft of it. I can celebrate hitting 1,337 because it makes me happy.

---

_P.S. Yes, I know 1,337 tests for a portfolio site is wonderfully absurd. But if you're going to be absurd, you might as well be precise about it._
`,l_=t({default:()=>u_}),u_=`---
id: hypergrowing-a-unicorn
title: 'Scaling a Unicorn: Infrastructure, Culture, and the IPO Journey'
summary: 'The challenge: maintaining engineering culture while rocketing from startup to IPO. This is how I built the core infrastructure teams that supported growth from 30 to 350+ engineers, drove a $3B+ valuation, and saved millions through architectural optimization.'
technologies: ['Kubernetes', 'AWS', 'DevOps', 'Automation', 'SRE']
impact: 'Scaled engineering org 10x through IPO. Reduced cloud spend by 40% during COVID lock downs. Established lasting culture pillars including biweekly tech talks and hackathons.'
year: '2018-2022'
order: 1
tags: ['unicorn', 'infrastructure', 'leadership', 'scaling', 'kubernetes', 'mentoring', 'culture']
---

## IPO Growth Journey

I built and led the Infrastructure and Data Infrastructure teams through a period of explosive hypergrowth: 400→4,000+ employees and **30→350+ engineers**. We took the company from a $191M valuation through an IPO to a $3B+ public entity. To support this, I helped architect a production Kubernetes platform from scratch, ensuring infrastructure was an enabler, not a bottleneck.

## Culture at Scale

Hypergrowth often kills culture. To prevent this, I launched **ACV Tech Talks**: a biweekly learning program by engineers, for engineers. Over three years, **75 different engineers gave 128+ talks** on topics ranging from Vim to Machine Learning. I personally presented 12 talks (including K8s autoscaling and blameless postmortems) and served as a pivotal sponsor for our 24-hour internal hackathons. These initiatives ensured we remained a learning organization even at scale.

## Cost Optimization & Migration

When COVID-19 impacted the auto industry, swift fiscal action was required. I led the infrastructure team to **reduce our multi-cloud spend by 40%** through aggressive resource optimization and autoscaling logic. Simultaneously, we internalized a massive migration of an acquired company's on-prem stack to the cloud. Originally scoped for an outsourced firm at >$1M, my team completed the migration with **half the headcount and one-third of the budget**, moving the entire stack to AWS with zero downtime.

## Infrastructure Platform

We didn't just run servers; we built a product for our developers. I oversaw the creation of a comprehensive K8s platform featuring Jenkins CI/CD automation, infrastructure-as-code, and scale-ready monitoring. This multi-tenant system allowed 350+ engineers to ship continuously, effectively decoupling deployment speed from infrastructure complexity.
`,d_=t({default:()=>f_}),f_=`# Darin Chambers

**Technologist, Inventor | Building What's Next on Rock-Solid Foundations**

---

With 30+ years of experience in the technology industry, I specialize in building innovative solutions that push the boundaries of what's possible while maintaining the reliability and robustness that enterprise systems demand.

## Expertise

- Software Engineering & Development
- Technical Leadership & Innovation
- Artificial Intelligence & Machine Learning
- Distributed Systems Architecture
- Developer Tools & Platforms

## Experience

Throughout my career, I've led teams, architected complex systems, and built products that have impacted millions of users. My work spans from cutting-edge AI/ML applications to rock-solid infrastructure that powers critical business operations.

## Philosophy

I focus on the bridge between "what's possible" and "what's practical," ensuring that visionary concepts are realized as dependable, real-world solutions. The future is built by those who understand both the art of the possible and the science of the reliable.

---

**Next Steps:** Type \`portfolio\`, \`blog\`, or \`posts\` to see more information or \`contact\` to get in touch.
`,p_=t({default:()=>m_}),m_=`# Contact Information

## Get in Touch

- Email: <a href="#" class="email-protected" data-user="hello" data-domain="darinchambers.com">hello@darinchambers.com</a>
- LinkedIn: [linkedin.com/in/darinchambers](https://www.linkedin.com/in/darinchambers)
- GitHub: [github.com/darinc](https://github.com/darinc)
- Blog: [darinchambers.com/blog](https://darinchambers.com/blog)

Location: United States / Eastern Time

---

## Availability

I love working with people on bold projects and quirky ideas. Feel free to reach out and tell me about yourself and what you are working on!

## Preferred Contact Method

Email or LinkedIn is the best first contact method.
`,h_=t({default:()=>g_}),g_='# Terminal Help\n\nWelcome to my interactive terminal! This is a Unix-like command-line interface where you can explore my work and read my blog.\n\n## Getting Help\n\n- **`help`** - Show this help message\n- **`help <command>`** - Show detailed help for a specific command\n- **`man`** - Display manual pages for commands\n- **`<command> --help`** - Show detailed help for any command\n\n**Example:** `help ls` or `ls --help`\n\n## Available Commands\n\n### Content & Navigation\n\n- **`about`** - Learn about my background and expertise\n- **`portfolio`** - View my projects and accomplishments\n- **`blog`** - Read my blog posts and articles\n- **`posts`** - Short-form posts and thoughts\n- **`contact`** - Get in touch with me\n- **`games`** - List playable games\n- **`changelog`** - View project version history\n\n### File System\n\n- **`ls`** - List directory contents\n- **`cd`** - Change directory\n- **`pwd`** - Print working directory\n- **`cat`** - Display file contents\n- **`tree`** - Show directory structure\n- **`mkdir`** - Create directories\n- **`rm`** - Remove files or directories\n- **`rmdir`** - Remove empty directories\n- **`render`** - Render markdown files\n\n### Core Utilities\n\n- **`echo`** - Display text\n- **`date`** - Show current date/time\n- **`clear`** - Clear the screen\n- **`history`** - Show command history\n- **`alias`** - Create command shortcuts\n- **`whoami`** - Display current user\n- **`which`** - Show path of commands\n\n### Novelty\n\n- **`figlet`** - ASCII art text banners\n- **`lolcat`** - Rainbow-colorize text output\n- **`ddate`** - Discordian calendar date\n- **`matrix`** - Matrix digital rain animation\n- **`life`** - Conway\'s Game of Life\n- **`polartetris`** - Tetris on a polar grid (fullscreen; Esc for menu)\n- **`boot`** - Simulated Linux boot sequence\n- **`shutdown`** - Simulated Linux shutdown\n- **`reboot`** - Full reboot animation\n- **`bsod`** - Fake Windows Blue Screen of Death\n\n## Quick Start\n\nTry these commands to explore:\n\n```\nabout           # Learn about me\nportfolio       # See my work\nblog            # Read my posts\nposts           # Short-form thoughts\ntree            # Explore the file structure\nls ~            # List home directory\n```\n\n## Advanced Features\n\n**Command Piping:** Chain commands with `|`\n\n```\ncat ~/blog/post.md | render\necho "Hello" | figlet\nfiglet "Hi" | lolcat\n```\n\n**Navigation:** Use arrow keys for command history, Tab for auto-complete\n\n**Aliases:** Create shortcuts with `alias ll=\'ls -la\'`\n\n---\n\n**Tip:** For detailed help on any command, use `<command> --help` or `help <command>`\n',__=t({default:()=>e1}),e1=`# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.32.0] - 2026-07-12

### Changed
- Renamed the short-form content type from \`notes\` to \`posts\` — the command, content directory, and route are all now \`posts\`

### Added
- \`dc-blog\`, \`dc-post\`, \`dc-portfolio\`, and \`dc-mine-career\` content-authoring skills for drafting site content in Darin's voice

### Removed
- Superseded \`new-post\` and \`mine-career\` skills (replaced by the \`dc-*\` equivalents)

## [0.31.1] - 2026-07-10

### Added
- MIT \`LICENSE\` file (previously linked from the README but missing)
- Terminal screenshot as the README hero image

### Changed
- README overhauled: live CI/Deploy/version badges, complete command reference with verified stats, and a hands-on command showcase

### Fixed
- Bumped \`dompurify\` to 3.4.11 to patch a moderate sanitizer advisory (GHSA-cmwh-pvxp-8882)

## [0.31.0] - 2026-06-14

### Added
- \`/bin/<command>\` route: launch any terminal command by URL (e.g. \`/bin/matrix\`), mirroring the shell. Unknown names fall through to the terminal's own "command not found"

### Changed
- Games are now classified explicitly via the games registry. \`life\` joins \`polartetris\` as a game, so both appear in the \`games\` catalog and use the canonical \`/games/<game>\` path (\`/games/life\`, \`/games/polartetris\`)
- \`matrix\` (the screensaver, not a game) now uses the canonical \`/bin/matrix\` path; the legacy flat \`/matrix\` and \`/life\` URLs continue to resolve

## [0.30.0] - 2026-06-14

### Added
- Deep-link route for launching games: \`/games/<game>\` (e.g. \`/games/polartetris\`) opens the game directly. Registry-driven, so every game in the registry is automatically routable; unknown game ids fall back to the games list. Typing a game's command keeps the address bar in sync (\`/games/polartetris\`)

## [0.29.0] - 2026-06-14

### Added
- \`games\` command: lists the games you can play in the terminal, with descriptions and clickable launch commands (driven by a shared games registry)
- A "games" entry in the navigation menu, with a deep-linkable \`/games\` route

## [0.28.0] - 2026-06-14

### Added
- \`polartetris\` command: a fullscreen Tetris played on a polar (radial) grid, faithfully ported from the original prototype — pieces fall inward along concentric rings and a spawn timer drops several at once
- In-game menu (open with Esc / Q / P) offering Resume, Restart, Sound toggle, and Quit game; "Quit game" tears the game down cleanly and returns to the terminal shell
- Theme-aware game chrome (matches the active terminal theme), persistent high score, WebAudio sound effects, and on-screen touch controls for mobile

## [0.27.4] - 2026-06-14

### Added
- Site favicon: an SVG icon for modern browsers, a multi-resolution \`favicon.ico\` fallback, and an apple-touch-icon for iOS home screens

### Fixed
- The browser no longer logs a 404 for \`/favicon.ico\` — the icon files are now shipped and referenced

### Changed
- Updated the toolchain and dependencies to current majors (Vite 8, TypeScript 6, ESLint 10, jsdom 29, marked 18, glob 13, and others); CI now runs on Node 22 with Node-24-based GitHub Actions

## [0.27.3] - 2026-06-13

### Changed
- Blog post URLs no longer carry the numeric sequence prefix (e.g. \`/blog/01-foo\` is now \`/blog/foo\`)

### Fixed
- Prerendering fails the build loudly when an HTML injection marker is missing, instead of silently shipping pages without meta tags or SEO content
- A single malformed content file is now skipped with a warning rather than aborting the whole prerender build
- The empty \`/notes\` section is no longer prerendered or listed in the sitemap until a note exists

### Removed
- Unused \`sanitizeHtmlCustom\` helper

## [0.27.2] - 2026-06-13

### Accessibility
- Honor the \`prefers-reduced-motion\` setting: the auto-firing screensaver is suppressed, the matrix rain renders a static frame, and non-essential CSS animations/transitions are neutralized
- Tab and Shift+Tab can now move focus out of the command input instead of being trapped (Tab is only captured for completion when there is text to complete)
- Added visible keyboard focus indicators to all interactive settings controls (theme buttons, sliders, checkboxes, selects, color pickers, reset button, and collapsible sections)

## [0.27.1] - 2026-06-13

### Fixed
- GitHub Pages deploy now runs only after CI succeeds, so production no longer ships from a failing build
- Restored the 80% branch-coverage gate with added tests for content formatting, prompt formatting, the virtual filesystem, and routing

### Security
- Content-Security-Policy is now delivered to production via a build-time meta tag (GitHub Pages does not honor \`_headers\`)
- Updated dompurify from 3.3.0 to 3.4.10 to patch a known mXSS advisory

## [0.27.0] - 2026-03-21

### Added
- Build-time prerendering for SEO and AI crawler access — generates static HTML pages with semantic content, per-page meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- Auto-generated sitemap.xml from discovered content at build time
- Hidden semantic HTML (\`seo-content\` class) so crawlers get real content while humans get the terminal experience

### Removed
- Static \`public/sitemap.xml\` replaced by auto-generated version

## [0.26.5] - 2026-03-21

### Changed
- Default dev server port changed from 5173 to 5175 to avoid port conflicts

## [0.26.4] - 2026-03-21

### Fixed
- \`sudo <cmd> | render\` now works when unauthenticated — pipeline waits for password flow to complete
- Sudo command returns proper \`CommandResult\` through normal rendering pipeline instead of calling \`showResult\` directly

## [0.26.3] - 2026-03-21

### Fixed
- \`.settings\` and \`.env\` files now show correct file sizes in \`ls -la\` instead of 0B
- \`writeFile()\` now sets size, permissions, owner, and modifiedTime metadata on file nodes

## [0.26.2] - 2026-03-06

### Fixed
- Empty notes message now says "No notes yet" instead of "No posts yet"

## [0.26.1] - 2026-03-06

### Changed
- Rename \`posts\` command to \`notes\` for clarity (avoids verb/noun ambiguity)
- Update routes from \`/post\` to \`/notes\`, navigation labels, and all user-facing text

## [0.26.0] - 2026-03-06

### Added
- Clickable command names in help and about pages via \`data-command\` links
- \`ContentFormatter.makeCommandsClickable()\` for post-processing rendered HTML
- Hover glow effect on clickable command code spans

## [0.25.0] - 2026-03-06

### Added
- \`notes\` command for short-form content with tag filtering, list/detail views
- Multi-platform \`posted\` links (LinkedIn, X, etc.) with external link rendering
- Posts integrated into navigation, routing, help, and virtual filesystem

## [0.24.0] - 2026-03-06

### Added
- Fullscreen mode for boot, shutdown, and reboot sequences (hides header, nav, and input)
- Scheduled command support for chaining commands with delays (used by reboot → boot)
- Auto-exit fullscreen when boot sequence reaches welcome message

### Changed
- Reboot now runs as two-phase sequence: shutdown with pause, then clear and boot from clean screen

## [0.23.0] - 2026-01-22

### Added
- changelog command to view project version history with version lookup and filtering
- CHANGELOG.md accessible in virtual filesystem at ~/CHANGELOG.md
- ChangelogParser utility for Keep a Changelog format parsing

## [0.22.1] - 2026-01-21

### Fixed
- Consistent font weight between command history and live input
- Input focus maintained after piped commands complete
- Scroll jump on piped commands prevented via overflow-anchor

## [0.22.0] - 2026-01-21

### Added
- rm command for removing files and directories with -r and -f flags
- Melt screen effect easter egg triggered by \`rm -rf /\`
- Command unregistration when deleting files from /usr/bin or /usr/local/bin

### Fixed
- Command history prompt alignment (removed extra space after prompt)

## [0.21.0] - 2026-01-20

### Added
- boot, shutdown, and reboot commands for nostalgic system simulation
- BSOD command with modern Windows 10/11 and classic XP/NT styles
- Animated boot sequences with BIOS POST, kernel messages, and service initialization

## [0.19.0] - 2026-01-20

### Added
- lolcat command for rainbow-colorizing text output
- Support for piping (e.g., \`figlet "Hi" | lolcat\`)
- Configurable spread and frequency options for color cycling

## [0.18.1] - 2026-01-20

### Changed
- Unified documentation metrics (test coverage, bundle size, file counts)
- Synchronized CLAUDE.md with automated update-docs script

## [0.18.0] - 2025-12-09

### Added
- Automatic screensaver content clearing on user interaction
- Screensaver output tracking in TerminalOutput component
- Animation cleanup when screensaver is dismissed

### Changed
- Screensaver now clears immediately on key press or mouse click

## [0.17.0] - 2025-12-08

### Added
- Conway's Game of Life screensaver with configurable speed, density, and patterns
- URL route support for /life command
- Viewport-based canvas sizing for full-screen animations

### Fixed
- Canvas element sanitization in HTML output
- Screensaver type validation to include life option

## [0.16.0] - 2025-12-07

### Added
- Test coverage percentage tracking in documentation update script
- Screensaver constants tracking from source code
- Gzipped bundle size notation in documentation metrics

### Changed
- Enhanced update-docs.js with automatic CLAUDE.md synchronization

## [0.15.0] - 2025-12-07

### Added
- Screensaver system with configurable inactivity timeout (default 5 minutes)
- Matrix digital rain as first screensaver with automatic activation after idle period
- Activity monitoring for keyboard, mouse, and touch events with smart debouncing
- Screensaver settings in settings UI and CLI (enable/disable, timeout 1-60 minutes, type selection)
- Page Visibility API integration to pause screensaver when tab is hidden

## [0.14.3] - 2025-12-07

### Fixed
- ESLint configuration for scripts directory to lint as Node.js JavaScript without TypeScript type-checking errors

## [0.14.2] - 2025-12-07

### Added
- Automated documentation update script to sync metrics across README, ARCHITECTURE, and CLAUDE documentation files
- New \`pnpm update-docs\` command for on-demand documentation synchronization

### Changed
- Integrated documentation updates into \`/finalize\` workflow as automatic first step
- Corrected documentation metrics (command count 22→25, bundle size ~120KB→~82KB)

## [0.14.1] - 2025-12-07

### Changed
- Refactored CSS to use CSS variables for spacing and line-height values
- Replaced hardcoded pixel values with semantic spacing tokens (--spacing-xs through --spacing-2xl)
- Improved responsive design consistency across mobile and desktop viewports

## [0.14.0] - 2025-11-25

### Added
- New \`which\` command to locate commands and display their virtual filesystem paths
- Support for \`-a\` flag to show all matching paths including aliases
- Alias resolution showing shell-style output (e.g., \`ll: aliased to ls -alh\`)

## [0.13.5] - 2025-11-24

### Changed
- Standardized documentation to use approximate metrics instead of exact counts
- Updated all .md files to use ranges (1,000+ tests, 50+ files, 80%+ coverage) to reduce maintenance burden

### Added
- Added echo and matrix commands to virtual filesystem for better discoverability

## [0.13.4] - 2025-11-23

### Fixed
- Mobile viewport handling to prevent header from staying hidden after keyboard dismissal
- iOS Safari auto-zoom when focusing terminal input by enforcing 16px minimum font size
- Terminal input not receiving focus on mobile when clicking navigation links

### Changed
- Updated CSS to use dynamic viewport height (100dvh) for better mobile keyboard support
- Added Visual Viewport API listener to restore scroll position after mobile keyboard dismissal

## [0.13.3] - 2025-11-23

### Fixed
- Matrix command animation accelerating with repeated executions

## [0.13.2] - 2025-11-23

### Fixed
- Corrected typo in "A Love Letter to Developers and the Terminal" blog post

## [0.13.1] - 2025-11-23

### Fixed
- Prettier configuration now preserves frontmatter formatting in markdown files
- Blog post tags arrays no longer wrap to multiple lines

## [0.13.0] - 2025-11-23

### Added
- New blog post: "1337 Unit Tests: Leet Status Unlocked"
- Blog post images directory structure (\`public/images/blog/\`)
- Responsive image CSS rules for markdown content
- \`width\` and \`height\` attributes to sanitizer allowlist

## [0.12.5] - 2025-11-23

### Fixed
- Removed unused \`header\` variable in Header component tests

## [0.12.4] - 2025-11-23

### Added
- Unit tests for Header component covering rendering, sanitization, and event handling

### Changed
- Header component now has 100% test coverage

## [0.12.3] - 2025-11-23

### Fixed
- GitHub Actions workflows now use pnpm instead of npm
- Package.json scripts now use pnpm commands

## [0.12.2] - 2025-11-23

### Changed
- Exclude novelty commands (ddate, discordian) from test coverage requirements

## [0.12.1] - 2025-11-23

### Fixed
- Portfolio command now accepts numeric indices (e.g., \`portfolio 1\`)
- Updated portfolio help text to document numeric access

## [0.12.0] - 2025-11-23

### Added
- @eslint/js dependency for ESLint configuration

### Changed
- Migrated package manager from npm to pnpm
- Updated all documentation to reflect pnpm usage

### Removed
- @types/dompurify dependency (dompurify provides its own types)
- @types/marked dependency (marked provides its own types)

### Fixed
- Linting warnings in Terminal component tests

## [0.11.5] - 2025-11-23

### Added
- GitHub Pages deployment configuration with automatic CI/CD
- SPA routing support via 404.html redirect workaround
- Manual deployment script using gh-pages package

### Changed
- Switched deployment platform from Cloudflare Pages to GitHub Pages
- Updated documentation to reflect GitHub Pages setup and configuration

## [0.11.4] - 2025-11-23

### Added
- Portfolio entry for scaling infrastructure at unicorn startup through IPO journey

### Changed
- Blog post frontmatter formatting to single-line tags array

## [0.11.3] - 2025-11-23

### Added
- Comprehensive test coverage for Terminal component
- Comprehensive test coverage for EnvVarManager utility
- Comprehensive test coverage for contact command

### Changed
- Branch coverage improved from 70.33% to 74.53%
- Overall test suite expanded from 1,248 to 1,326 tests

## [0.11.2] - 2025-11-22

### Fixed
- Updated js-yaml dependency to fix prototype pollution vulnerability
- Consolidated AUDIT.md to focus on current status and actionable items

### Changed
- Streamlined audit report from detailed implementation history to concise summary

## [0.11.1] - 2025-11-22

### Changed
- Updated API.md with current interface signatures and type definitions
- Updated ARCHITECTURE.md with accurate statistics and component documentation
- Updated SECURITY.md with correct security layer descriptions

### Removed
- Removed TEST.md (testing plan complete, all goals achieved)

## [0.11.0] - 2025-11-22

### Added
- JavaScript-based email obfuscation to protect contact email from bots
- EmailProtection utility with click handler and keyboard accessibility
- Comprehensive test suite for email protection functionality

## [0.10.21] - 2025-11-22

### Changed
- Updated CSP header to allow mailto links in form-action directive
- Improved contact page formatting with proper markdown list syntax
- Fixed navigation text in about page to reference blog

## [0.10.20] - 2025-11-22

### Changed
- Enhanced static asset routing in redirects configuration
- Updated repository URLs in documentation

### Removed
- Removed placeholder portfolio content files

## [0.10.19] - 2025-11-21

### Changed
- Simplified README from 285 to 114 lines
- Removed all emojis from README headers
- Fixed inaccuracies in test counts and flag names

## [0.10.18] - 2025-11-21

### Added
- SEO: robots.txt and sitemap.xml for search engine crawling
- Social sharing: Open Graph and Twitter Card meta tags

### Fixed
- README version badge now matches package.json

## [0.10.17] - 2025-11-21

### Added
- Friendly empty state messages for portfolio and blog commands
- Tag filter suggestions showing top 5 popular tags when no results found
- Unit tests for portfolio and blog empty state handling

### Changed
- Centralized user-facing messages in constants for consistency

## [0.10.16] - 2025-11-18

### Fixed
- Blog command now uses \`--tags\` flag (plural) to match portfolio command
- Fixed type handling bug that caused error when calling \`blog --tags\` without a value
- Tag listing now displays all blog tags with counts when using \`blog --tags\`

### Changed
- Updated all documentation and examples to use \`blog --tags\` instead of \`blog --tag\`

## [0.10.15] - 2025-11-18

### Changed
- Improved blog post content and grammar
- Enhanced clarity in technical writing

## [0.10.14] - 2025-11-18

### Added
- SVG Graph Network library integration for blog post demos
- Demo graph data files for command tree and library features visualization

## [0.10.13] - 2025-11-16

### Fixed
- Blog post URLs now update correctly when typing commands like "blog we-trick-rocks-into-thinking"
- Clicking blog links in content now updates URL and navigation state
- Improved scroll-to-top reliability for direct URL navigation to blog posts

### Changed
- Router now validates blog post existence before generating URLs
- Terminal click handler integrates with router for proper navigation

## [0.10.12] - 2025-11-16

### Added
- Portfolio summary field for concise project descriptions
- Portfolio order field for manual sorting control
- Auto-import blog, portfolio, and content files using Vite's import.meta.glob()
- Comprehensive unit tests for dynamic file loading methods

### Changed
- Portfolio entries now display with summary instead of full description in list view
- Portfolio sorted by order field (ascending) instead of alphabetically
- Blog post summaries expanded by 50%
- FileSystemInitializer now discovers markdown files dynamically instead of hardcoded imports
- Added vite/client, node, and figlet types to tsconfig.json

## [0.10.11] - 2025-11-11

### Fixed
- Portfolio metadata (Technologies, Impact, Tags) now properly separated on individual lines
- Updated test to reference correct blog post filename with numeric prefix

## [0.10.10] - 2025-11-11

### Changed
- Added consistent indentation to detail pages (blog posts, portfolio items, about page)
- Portfolio titles now clickable without separate "View Details" link
- Fixed tag paragraphs to not be indented

## [0.10.9] - 2025-11-11

### Changed
- Blog post filenames now use numeric prefixes for same-day ordering
- Blog tags use hyphens for multi-word tags
- DC theme colors updated for WCAG AA accessibility compliance
- Green and White themes now have distinct accent colors
- Improved spacing and indentation in blog list view

## [0.10.8] - 2025-11-11

### Changed
- Increased vertical spacing between blog posts in list view

## [0.10.7] - 2025-11-11

### Added
- Recursive alias resolution with maximum depth protection
- Per-stage alias resolution in command pipelines

### Fixed
- Pipeline detection now occurs after alias expansion
- Tree command test assertions to check all output lines
- Missing helper function imports in integration tests

## [0.10.6] - 2025-11-11

### Fixed
- Alias resolution now occurs before environment variable expansion
- Escaped quotes in command parser now handled correctly
- Settings persistence to localStorage when changing theme
- Mock filesystem now includes readme.md in home directory

### Added
- createDirectory method to IFileSystem interface and FileSystemService

## [0.10.5] - 2025-11-11

### Fixed
- Settings command now accepts both camelCase and hyphenated syntax
- Test expectations aligned with actual settings structure
- Theme names updated to valid values in tests
- Settings file path references corrected across tests

## [0.10.4] - 2025-11-10

### Fixed
- Settings command registration with correct parameters in integration tests
- Pipeline execution error message patterns to match actual implementation
- History command tests to check all output lines instead of just last line
- localStorage mock to prevent double initialization
- Storage keys changed to use underscores for consistency with tests

## [0.10.3] - 2025-11-10

### Fixed
- Integration test cd command registration to properly update PWD environment variable
- Mock filesystem now includes content directory with about, contact, and help files
- Integration tests now use Terminal's internal TerminalInput for proper history tracking

### Changed
- Removed target="_blank" attribute from markdown link rendering

## [0.10.2] - 2025-11-10

### Fixed
- Integration test environment setup with scrollIntoView mock for jsdom
- Terminal input now clears after command execution in programmatic calls
- Settings command shorthand syntax now accepts direct setting names
- Mock filesystem includes blog and portfolio directories

### Added
- Target blank attribute to markdown links for external navigation

## [0.10.1] - 2025-11-10

### Fixed
- Alias manager unit tests to account for default alias
- Router URL mocking in jsdom for navigation tests
- Cat command now reads from stdin in pipelines

### Added
- Integration test helpers with complete terminal setup
- Mock filesystem with /home/guest directory for alias storage

## [0.10.0] - 2025-11-10

### Added
- Tab completion for file paths in commands like cat, cd, and ls
- Default alias ll for ls -alh command

### Changed
- Settings label shortened from "Background (Secondary)" to "BG (Secondary)"

## [0.9.0] - 2025-11-10

### Added
- Clickable header ASCII art that clears terminal when clicked
- Visual hover and active states for header interaction

## [0.8.1] - 2025-11-10

### Fixed
- Scroll behavior now works correctly for long content by using double requestAnimationFrame
- Replaced manual scroll calculations with browser-native scrollIntoView for reliability
- Removed complex auto-detection logic in favor of explicit scrollBehavior flags

## [0.8.0] - 2025-11-10

### Added
- Smart scroll behavior for long content with auto-detect feature flag
- Autoscroll setting to toggle between smart mode and classic scroll-to-bottom
- Commands with explicit scrollBehavior control (blog, portfolio, about, tree)

### Changed
- Long content now scrolls to command line instead of bottom for natural reading flow
- Short content continues using classic scroll-to-bottom behavior

## [0.7.0] - 2025-11-10

### Added
- Google Fonts loading for Fira Code and JetBrains Mono for universal coverage
- Updated CSP to allow fonts.googleapis.com and fonts.gstatic.com

### Changed
- Font stack now prioritizes Fira Code and JetBrains Mono for better readability
- Default font changed from Courier New to Fira Code
- Removed SF Mono and Consolas from font options

## [0.6.1] - 2025-11-09

### Fixed
- Matrix animation no longer speeds up when running the command multiple times
- Previous matrix animations are now properly stopped (both JavaScript and CSS)

## [0.6.0] - 2025-11-09

### Added
- URL-based tag filtering with query parameters for portfolio command
- Clickable tag buttons throughout portfolio and blog displays
- Clickable navigation links for all "Read Post" and "View Details" actions

### Changed
- Router now supports query parameter parsing for enhanced navigation
- All back navigation links converted to proper clickable hyperlinks

## [0.5.0] - 2025-11-09

### Added
- Matrix command now updates browser URL and history
- Direct URL access support for matrix command (/matrix)

## [0.4.1] - 2025-11-09

### Removed
- Outdated audit documentation files
- Duplicate test plan file (test-md.md)
- Incorrect project template (.CLAUDE.md)

### Fixed
- ESLint warnings for nullish coalescing in matrix animation

## [0.4.0] - 2025-11-07

### Added
- Matrix digital rain animation command with CSS-based animations
- Support for --speed flag to control animation speed (0.1-5.0x)
- Support for --theme flag to override current terminal theme
- Auto-detection of terminal dimensions for responsive display

## [0.3.1] - 2025-11-07

### Fixed
- Text selection now persists when copying content from terminal output
- Click handler no longer clears selection when user finishes selecting text

## [0.3.0] - 2025-11-07

### Added
- Universal --help flag support across all 24 commands
- help command now supports 'help <command>' syntax

### Changed
- Redesigned help.md to focus on command discovery (reduced from 142 to 69 lines)
- All error messages now include helpful "Try '<command> --help'" hints
- Standardized help output format across all commands

## [0.2.1] - 2025-11-06

### Fixed
- All ESLint errors and warnings in codebase
- Type safety issues with unsafe assignments and template expressions
- Floating promises in event handlers and async callbacks
- Import ordering and code style inconsistencies

## [0.2.0] - 2025-11-06

### Added
- ESLint with TypeScript support for code quality enforcement
- Prettier for automatic code formatting
- Husky pre-commit hooks with lint-staged for automated checks
- GitHub Actions CI/CD workflows for testing, building, and deployment

### Changed
- Formatted entire codebase with Prettier
- Created separate tsconfig.build.json for production builds

### Fixed
- TypeScript focus() errors in Terminal component

## [0.1.4] - 2025-11-06

### Changed
- Added comprehensive header comments to all 22 command files
- Updated AUDIT.md to reflect complete command documentation coverage

## [0.1.3] - 2025-11-06

### Fixed
- Navigation buttons now properly clear terminal scrollback history when clicked

## [0.1.2] - 2025-11-06

### Changed
- Upgraded @types/node from 22.19.0 to 24.10.0
- Verified compatibility with Node.js 24.x type definitions

## [0.1.1] - 2025-11-06

### Fixed
- Settings UI now displays interactive controls properly after DOMPurify sanitization
- Added form elements and semantic HTML tags to sanitizer allowlist
- Added data-* and aria-* attributes to maintain CSP-compliant event delegation

## [0.1.0] - 2025-11-06

### Changed
- Upgraded Vite from 6.0.11 to 7.2.1
- Updated build target from es2015 to baseline-widely-available for modern browsers
- Build now targets Chrome 107+, Firefox 104+, Safari 16+

## [0.0.61] - 2025-11-06

### Changed
- Updated vitest, @vitest/coverage-v8, @vitest/ui from 4.0.4 to 4.0.7
- Updated jsdom from 27.0.1 to 27.1.0
- Updated @types/node from 22.18.12 to 22.19.0
- Deferred Vite 7 and @types/node 24 major updates to dedicated upgrade cycle

## [0.0.60] - 2025-11-06

### Added
- Complete documentation suite including README.md, ARCHITECTURE.md, API.md, CONTRIBUTING.md, DEPLOYMENT.md, and SECURITY.md
- Comprehensive project overview with installation, commands, and development workflow
- System architecture documentation with design patterns and data flow diagrams
- API reference with examples for extending commands and features

### Changed
- Updated AUDIT.md to reflect Cloudflare Pages deployment platform
- Documentation status upgraded from missing to comprehensive

## [0.0.59] - 2025-11-06

### Added
- Theme-adaptive CSS variables for transparent accent colors (5%, 10%, 15%, 30% opacity)

### Fixed
- Paper theme color contrast to meet WCAG AA standards (dim: #666666, accent: #007298)
- Hardcoded green rgba colors replaced with theme-adaptive variables across all CSS files

### Changed
- All background highlights now automatically adapt to active theme

## [0.0.58] - 2025-11-06

### Added
- Comprehensive ARIA attributes for terminal input, navigation, and form controls
- Dynamic aria-current support for active navigation state with Router integration
- Error messages with role="alert" and aria-describedby linking
- Automatic focus management for settings panel with Escape key support

### Changed
- Navigation now uses aria-current to indicate active page
- Range sliders announce current values with aria-value attributes
- Accessibility risk reduced from MEDIUM to LOW in audit

## [0.0.57] - 2025-11-06

### Added
- Comprehensive test suite with 412 new tests across utilities, components, and commands

### Changed
- Test coverage improved from 44.99% to 70.14%
- CSP moved to _headers file for production deployments

### Fixed
- CSP meta tag blocking Vite dev server functionality

## [0.0.56] - 2025-11-05

### Changed
- Eliminated all unsafe any type usage across codebase
- Added type guards for frontmatter validation in BlogParser and PortfolioParser
- Replaced any types with proper interfaces in ContentFormatter

### Fixed
- Runtime validation now catches invalid frontmatter before processing
- Better error messages for missing or malformed content fields

## [0.0.55] - 2025-11-05

### Added
- DOMPurify sanitization for all innerHTML usage to prevent XSS attacks
- Strict Content Security Policy in index.html and Cloudflare Pages headers
- Comprehensive security test suite with XSS and CSP compliance tests

### Changed
- Refactored settings UI to use event delegation instead of inline handlers
- Removed global window.executeCommand exposure for improved security

## [0.0.54] - 2025-11-05

### Fixed
- TypeScript build errors for figlet font imports
- Added @types/figlet package for proper type definitions
- Updated font imports to use .js extensions for bundler module resolution

## [0.0.53] - 2025-11-05

### Changed
- Unified all content to markdown-first approach with YAML frontmatter
- Reorganized content structure: blog and portfolio now in src/content/ subdirectories
- Portfolio command now reads from markdown files instead of TypeScript data

### Removed
- Unused TypeScript data files (about.ts, contact.ts, skills.ts)
- src/data/ and src/blog/ directories replaced by src/content/ and src/types/

## [0.0.52] - 2025-11-05

### Changed
- H1 and H2 headings now use cyan color via hue-rotate filter for better visual hierarchy
- H1 headings styled with background tint and bottom border instead of glow effect

## [0.0.51] - 2025-11-04

### Fixed
- CommandArgs now properly handles string-value flags like \`-f\` for figlet
- figlet \`-f\` flag now correctly accepts font names (banner, slant, small, standard)

## [0.0.50] - 2025-11-03

### Added
- figlet command for converting text to ASCII art banners
- Support for multiple fonts (standard, slant, banner, small)
- Text alignment options (center, left, right)
- Stdin support for piping text to figlet

## [0.0.49] - 2025-11-03

### Fixed
- ddate command numeric argument order now correctly uses month-day-year format

## [0.0.48] - 2025-11-03

### Added
- ddate command for displaying dates in Discordian calendar format
- Discordian calendar utility with full conversion logic
- New NOVELTY COMMANDS category in help documentation
- Support for St. Tib's Day (Feb 29) and Apostle Day detection
- Created /src/commands/novelty/ directory for esoteric commands

## [0.0.47] - 2025-11-03

### Added
- Secondary background color customization in settings CLI and UI
- Background (Secondary) color picker in settings advanced section

### Changed
- Amber theme secondary background color darkened from #241c14 to #0f0b08 for better contrast

## [0.0.46] - 2025-11-03

### Fixed
- CommandArgs flag parsing now correctly handles positional arguments after combined flags
- ls command with flags and file argument now works in any order (e.g., \`ls -alh .secret\`)

## [0.0.45] - 2025-11-03

### Added
- ls command now supports -a, -l, and -h flags for enhanced directory listing
- Long format listing with permissions, owner, size, date, and filename
- Human-readable file sizes (e.g., 1.1K, 2.4M) with -h flag
- Show hidden files (starting with .) with -a flag

### Changed
- CommandArgs now expands combined short flags (e.g., -alh → -a -l -h)
- FileSystemNode interface extended with metadata fields (permissions, owner, size, modifiedTime, isHidden)

## [0.0.44] - 2025-11-03

### Added
- URL routing system with History API for shareable deep links
- Support for direct navigation to blog posts and pages via URLs
- Automatic URL sync when typing commands in terminal

### Changed
- Clear command now resets URL to home route

### Fixed
- Updated all tests to reflect default theme change to Amber

## [0.0.43] - 2025-11-03

### Added
- Automatically execute about command on page load for better first impression

### Changed
- Default theme changed from Green to Amber
- Header prompt font size reduced from 16px to 14px

### Fixed
- Header tagline now uses theme-aware color for proper contrast on Paper theme

## [0.0.42] - 2025-11-03

### Added
- Environment variable system with platform variables (HOME, USER, PWD, OLDPWD, HOSTNAME)
- Variable expansion in commands using $VAR and \${VAR} syntax
- env and export commands for managing environment variables
- Customizable prompt format with bash-style escape sequences

### Changed
- Default prompt format simplified to "\\W \\$ " showing only last directory
- Prompt updates immediately when changed via settings command

### Fixed
- Root directory now correctly displays as "/" instead of "~" in prompt
- Custom colors properly cleared when switching to preset themes
- cd command now supports "cd -" to return to previous directory

## [0.0.41] - 2025-11-02

### Added
- Settings command to virtual filesystem at /usr/local/bin/settings

### Fixed
- cd command no longer changes username based on directory navigation
- User remains consistent when navigating to different home directories

## [0.0.40] - 2025-11-02

### Added
- TODO.md with prioritized backlog for settings enhancements

### Removed
- SETTINGS.md implementation plan (replaced by TODO.md)

## [0.0.39] - 2025-11-02

### Added
- Comprehensive unit tests for settings command
- Test coverage for all settings subcommands and error handling
- Validation tests for theme switching, fonts, and effects

## [0.0.38] - 2025-11-02

### Added
- Paper theme with teal accent and light backgrounds for panels
- Secondary background color system for theme-aware panels and headers

### Changed
- Theme buttons now display with their actual theme background colors
- Simplified theme labels: Green, Amber, White, Cyan, Paper
- Default settings: scan lines off, glow off, border on

### Fixed
- Page border now properly visible around header and navigation
- Glow effect now uses theme accent color instead of hardcoded green

## [0.0.37] - 2025-11-02

### Fixed
- Updated SettingsManager test suite to align with refactored effects architecture
- Replaced deprecated CRT effect references with granular scanLines, glow, and border controls

## [0.0.36] - 2025-11-01

### Added
- Page border setting with theme-aware styling
- Live updates for all visible settings panels when settings change
- Responsive button wrapping for theme selection buttons

## [0.0.35] - 2025-11-01

### Changed
- Split CRT effects into separate scan lines and glow controls
- Theme buttons now display in their respective theme colors
- Improved slider track visibility with theme-aware styling

### Fixed
- Slider thumb now properly centered on track with rounded rectangle shape
- Settings panel spacing adjusted for better visual hierarchy

## [0.0.34] - 2025-11-01

### Added
- Interactive settings UI with clickable controls for managing preferences
- Theme selection buttons with color preview circles
- Font size slider and family dropdown controls
- Collapsible advanced section for custom color picking
- Real-time CSS updates via custom event system

## [0.0.33] - 2025-11-01

### Added
- Settings command with CLI interface for managing terminal preferences
- Theme switching via command line with four preset themes
- Font size and family configuration commands
- CRT effects and animation speed toggle commands

## [0.0.32] - 2025-11-01

### Added
- ThemeManager service for applying color themes to terminal interface
- Four preset themes: Green, Yellow, White, and Light Blue
- Custom color support with hex color validation

## [0.0.31] - 2025-11-01

### Added
- SettingsManager service for managing user-configurable terminal preferences
- Settings type definitions with theme, font, and effects configuration
- Dual storage system using localStorage and virtual filesystem

## [0.0.30] - 2025-10-31

### Changed
- Refactored MarkdownRenderer to use marked library for improved markdown parsing
- Renamed MarkdownRenderer to MarkdownService for clarity

### Added
- MarkedAdapter module to integrate marked library with application
- Test suites for MarkdownService and MarkedAdapter

## [0.0.29] - 2025-10-30

### Added
- Comprehensive test suite for markdown core modules (ParseContext, InlineRenderer, FrontmatterParser)
- Test fixture infrastructure with markdown samples and loader utilities

### Changed
- Extracted HTML escaping logic to shared utility module to eliminate duplication

## [0.0.28] - 2025-10-29

### Fixed
- Excessive whitespace between list items in markdown rendering

## [0.0.27] - 2025-10-29

### Fixed
- Cat command now displays file contents when run standalone

## [0.0.26] - 2025-10-29

### Added
- CommandExecutor class to handle command execution logic separately from UI

### Changed
- Refactored Terminal component to extract execution logic into CommandExecutor
- Terminal constructor now uses dependency injection for dispatcher and executor

### Fixed
- Navigation clicks now support piped commands
- Fixed missing raw flag check in executeCommand method

## [0.0.25] - 2025-10-29

### Changed
- Updated blog and tree commands to use CommandArgs for consistent argument parsing
- Fixed TypeScript unused parameter warnings across all command files

## [0.0.24] - 2025-10-29

### Added
- Centralized constants module for paths and command signals
- Custom error class hierarchy with AppError, FileSystemError, and CommandNotFoundError
- CommandArgs class for typed argument parsing with flag and positional support

### Changed
- Standardized error handling across FileSystemService and CommandDispatcher
- Eliminated magic strings by consolidating paths and signals into constants

## [0.0.23] - 2025-10-29

### Changed
- Refactored FileSystem into modular architecture with separated concerns
- Split monolithic FileSystem class into IFileSystem interface, FileSystemService implementation, and FileSystemInitializer
- Updated all commands to depend on IFileSystem interface for improved testability
- Added comprehensive FileSystem test suite with 41 new tests

## [0.0.22] - 2025-10-29

### Added
- Complete test suite for Command Parsing System with 81 tests
- CommandParser tests with 100% statement coverage
- PipelineParser tests with 100% statement coverage
- CommandDispatcher tests with 97.5% statement coverage

## [0.0.21] - 2025-10-29

### Added
- Vitest testing framework with jsdom environment and coverage reporting
- Test infrastructure with organized directory structure for unit, integration, and E2E tests
- Testing utilities including @testing-library/dom and @testing-library/user-event
- Initial test suite with CommandParser and PipelineParser example tests (43 tests passing)
- Test scripts for running, watching, and generating coverage reports (test, test:ui, test:coverage, test:watch, test:run)
- Vitest configuration with coverage thresholds set to 80% for lines, functions, branches, and statements

## [0.0.20] - 2025-10-28

### Changed
- Refactored MarkdownRenderer to reduce cyclomatic complexity from ~18 to <5 per method
- Restructured markdown parsing using Chain of Responsibility pattern with dedicated handlers
- Split monolithic 269-line MarkdownRenderer into modular components for better maintainability

### Added
- ParseContext class for managing markdown parsing state
- LineHandler interface for extensible markdown element processing
- InlineRenderer utility for processing inline markdown (bold, italic, code, links)
- Specialized handlers: CodeBlockHandler, HeaderHandler, ListHandler, EmptyLineHandler, ParagraphHandler
- MarkdownParser orchestrator for coordinating handler chain execution
- FrontmatterParser for YAML frontmatter extraction and rendering
- Comprehensive code complexity analysis report in audits/ directory
- Detailed refactoring plan documentation for markdown renderer improvements

### Technical
- Reduced average method complexity by 83% in markdown rendering system
- Improved code maintainability and testability through separation of concerns
- Maintained backward compatibility - no breaking changes to public API
- MarkdownRenderer facade preserves existing interface while delegating to new architecture

## [0.0.19] - 2025-10-27

### Changed
- Enhanced all command outputs with rich markdown rendering for improved readability
- Converted static content commands (about, contact, skills, help) to markdown format
- Implemented dynamic markdown generation for portfolio and blog list views
- Added ContentFormatter utility for consistent markdown generation
- All commands now use MarkdownRenderer with styled HTML output

### Added
- Created markdown content files in /home/darin/content/ directory
- Added about.md, contact.md, skills.md, and help.md content files

## [0.0.18] - 2025-10-27

### Changed
- Refactored monolithic CSS file into modular components for better maintainability
- Split terminal.css (520 lines) into 10 focused stylesheet modules
- Organized styles by component: variables, base, header, navigation, container, io, scrollbar, markdown, and responsive

## [0.0.17] - 2025-10-26

### Added
- Navigation links now automatically clear terminal before executing clicked command for cleaner UX
- Navigation responsive breakpoints at 480px and 375px for better mobile display

### Fixed
- Fixed horizontal scrolling on mobile devices (iPhone) in terminal window
- Navigation links no longer wrap to multiple lines on small mobile devices
- Added overflow-x: hidden to body, terminal-container, and header-ascii
- Added max-width constraints (100vw, 100%) to prevent horizontal overflow
- Progressively reduced font size, padding, and gap spacing to fit all navigation items on one line

### Changed
- Navigation links scale down to 11px font on screens ≤ 480px
- Navigation links scale down to 10px font on screens ≤ 375px
- Reduced gap spacing between navigation items on smaller screens (6px at 480px, 5px at 375px)
- Adjusted padding to 2px 5px at 480px and 2px 4px at 375px for compact layout
- Terminal.executeCommand() now accepts optional clearFirst parameter to clear terminal before command execution
- Note: Did not add overflow-x: hidden to #terminal-output as it breaks scroll-to-bottom behavior

## [0.0.16] - 2025-10-26

### Added
- Rainbow gradient ASCII art header displaying "DARIN CHAMBERS" in large block letters
- Header component with colorful gradient styling inspired by figlet and lolcat
- AsciiArt utility for generating ASCII art text
- Command prompt reference "$ whoami | figlet | lolcat" displayed in header
- Fully responsive header with progressive scaling across all screen sizes
- Multiple responsive breakpoints (1169px, 1024px, 768px, 640px, 480px, 375px)
- Z-index layering to handle header/prompt overlap gracefully

### Changed
- Replaced "dc.com" navigation brand with prominent ASCII art header
- Navigation bar now centers command links without brand text
- Welcome message simplified to remove redundant branding text (now shown in header)
- Enhanced visual hierarchy with gradient-styled branding at page top
- Tagline styled in grey for better visual contrast
- Header prompt positioned on same line as ASCII art on large screens
- Header prompt automatically hidden on screens below 1169px width
- Progressive font scaling ensures header fits on mobile devices down to 375px

## [0.0.15] - 2025-10-26

### Added
- echo command for displaying text output with full pipe support
- Support for -e flag in echo to interpret escape sequences (\\n, \\t, \\\\, etc.)
- Stdin passthrough in echo when no arguments provided (useful in pipelines)

### Changed
- Help command updated to include echo in CORE COMMANDS section

## [0.0.14] - 2025-10-26

### Added
- Command piping support with Unix-style pipe operator (|) for chaining commands
- PipelineParser utility for parsing pipe syntax while respecting quoted strings
- stdin parameter to Command interface for receiving piped input
- raw flag in CommandResult interface to prevent double-display during piping
- dispatchPipeline method in CommandDispatcher for sequential command execution
- Pipe detection logic in Terminal component routing to appropriate dispatcher

### Changed
- cat command now sets raw flag for seamless piping integration
- render command accepts stdin as alternative to file argument for pipe support
- All command execute signatures updated with optional stdin parameter
- Terminal output logic skips display when raw flag is set
- Pipeline stops execution on first error for clear error reporting

## [0.0.13] - 2025-10-26

### Added
- Markdown rendering command (render) to display formatted markdown with rich styling
- MarkdownRenderer utility with support for headers, bold, italic, code blocks, lists, and links
- HTML output support in command system via html flag in CommandResult interface
- CSS styles for markdown rendering with proper typography, colors, and spacing
- writeHTML method in TerminalOutput component for rendering formatted HTML content
- render command in /usr/bin for converting markdown files to formatted display

### Changed
- CommandResult interface now supports optional html flag to indicate HTML output
- Terminal output system can now display both plain text and formatted HTML content
- Blog posts and markdown files can now be beautifully rendered with the render command

## [0.0.12] - 2025-10-26

### Added
- Blog posts stored as individual markdown files with YAML frontmatter
- BlogParser utility for parsing frontmatter and markdown content
- /home/darin/blog/ directory in virtual filesystem with blog post files
- Tag filtering support in blog command (blog --tags <tag>)
- Blog posts accessible via cat command (e.g., cat /home/darin/blog/2024-09-15-ai-production-lessons.md)

### Changed
- Blog command now reads from filesystem instead of static TypeScript data
- Blog posts are individual .md files in src/blog/ directory
- Blog data structure uses YAML frontmatter for metadata (title, date, tags, summary)
- Removed static blogData array from src/data/blog.ts (kept BlogPost interface)

## [0.0.11] - 2025-10-26

### Changed
- Reorganized command source code into semantic categories (core, fs, local)
- Moved content commands (about, portfolio, blog, contact, skills) from /usr/bin to /usr/local/bin in virtual filesystem
- Core system commands remain in /usr/bin (help, clear, history, date, whoami, alias, unalias)
- Filesystem commands remain in /usr/bin (ls, cd, pwd, cat, tree)
- Updated command file structure: src/commands/core/, src/commands/fs/, src/commands/local/
- No functional changes to command behavior, purely organizational improvements

## [0.0.10] - 2025-10-26

### Added
- Implemented whoami command to display current username
- Added getUsername() method to Terminal component for querying current user

### Changed
- Changed default logged-in user from 'guest' to 'darin'
- Updated home directory from /home/guest to /home/darin
- Updated terminal prompt to display darin@darinchambers.com:~/path$
- Updated FileSystem path shortening to treat /home/darin as ~ (tilde)
- Kept /home/guest directory intact in virtual filesystem for future user switching

## [0.0.9] - 2025-10-25

### Added
- Implemented alias command for creating and displaying command aliases
- Implemented unalias command for removing command aliases
- Implemented date command to display current date and time
- Created AliasManager utility class for managing user-defined command aliases
- Added alias persistence to virtual file system in .alias file at /home/guest/.alias
- Added writeFile() method to FileSystem for creating and updating files
- Integrated alias resolution into Terminal command execution flow
- Added setAliasManager() method to Terminal component
- Updated help command documentation to include alias, unalias, and date commands
- Added new commands to /usr/bin in virtual file system

## [0.0.8] - 2025-10-25

### Added
- Implemented history command to display command history with numbered entries
- Added getHistory() method to TerminalInput component for accessing command history
- Added getInput() method to Terminal component to expose TerminalInput instance
- Added history command to /usr/bin in virtual file system
- Updated help command documentation to include history command

### Fixed
- Fixed terminal font rendering for tree command output by adjusting line-height to 1.0
- Eliminated gaps in vertical box-drawing characters by removing line margins
- Improved monospace font rendering with Courier New for consistent character spacing
- Changed white-space from pre-wrap to pre for better tree visualization

## [0.0.7] - 2025-10-25

### Added
- Implemented tree command for visualizing directory structure with hierarchical ASCII output
- Added getTree() method to FileSystem utility for generating directory tree visualization
- Added buildTree() helper method with support for customizable depth limits
- Tree command supports -L flag for specifying maximum depth (default: 3 levels)
- Tree output uses ASCII box-drawing characters (├──, └──, │) for visual hierarchy
- Directories are sorted before files in tree output for better organization
- Added tree command to /usr/bin in virtual file system
- Updated help command documentation to include tree command

## [0.0.6] - 2025-10-25

### Changed
- Repositioned terminal prompt and input field to flow naturally within terminal output area
- Terminal input now appears as the last line in the output, scrolling with content like a real terminal
- Updated TerminalOutput component to insert content before the input line
- Modified clear command to preserve input line while clearing output
- Improved terminal scrolling behavior to keep input visible

## [0.0.5] - 2025-10-25

### Added
- Implemented core content commands (about, portfolio, blog, contact, skills) with professional information and interactive displays
- Created about command displaying bio, expertise, experience, and philosophy
- Created portfolio command showcasing 4 major projects with detailed views
- Created blog command with 3 blog posts covering AI/ML, distributed systems, and developer experience
- Created contact command with email, LinkedIn, GitHub, Twitter, and availability information
- Created skills command displaying technical skills organized by category (AI/ML, Languages, Cloud, Frameworks, Architecture, Leadership)
- Added comprehensive content data files for all commands
- Updated file system with additional files in /home/darin (contact.txt, blog.txt)
- Updated /usr/bin with all new command references
- Redesigned navigation bar to feature core content commands
- Enhanced help command with organized command categories
- Updated welcome message to highlight core features

## [0.0.4] - 2025-10-25

### Added
- Implemented virtual Linux-like file system with navigation commands (ls, cd, pwd, cat) and directory structure
- Created FileSystem utility class with support for directories, files, and path resolution
- Added directory structure: /root, /home/guest, /home/darin, /usr/bin, /usr/local/bin
- Implemented ls command for listing directory contents
- Implemented cd command for changing directories with prompt updates
- Implemented pwd command for displaying current working directory
- Implemented cat command for reading file contents
- Added easter egg content in /home/darin directory (.secret file)
- Created informational files: README.txt, about.txt, projects.txt
- Terminal prompt now reflects current directory location
- Updated navigation bar with file system commands
- Updated help command with file system command documentation

## [0.0.3] - 2025-10-25

### Added
- Added hybrid UI navigation with clickable command shortcuts that integrate seamlessly with terminal input
- Created Navigation component for managing clickable command links
- Implemented programmatic command execution from navigation clicks
- Added navigation bar with retro terminal styling and hover effects
- Navigation items automatically execute commands when clicked
- Integrated navigation with command history tracking
- Added mobile-responsive navigation layout

## [0.0.2] - 2025-10-25

### Added
- Implemented interactive terminal UI with command parser, input/output system, command history navigation, and tab completion
- Created Terminal component for managing terminal state and interactions
- Built TerminalInput component with arrow key history navigation and tab completion
- Built TerminalOutput component for rendering command output with styling
- Implemented CommandParser utility for parsing command strings with quoted argument support
- Implemented CommandDispatcher utility for routing commands with alias support
- Added Command interface for type-safe command implementations
- Created retro terminal aesthetics with CRT effects, scan lines, and green monospace styling
- Added basic commands: help and clear
- Implemented welcome message displaying tagline

## [0.0.1] - 2025-10-25

### Added
- Initial project setup with TypeScript, Vite build system, and base directory structure for terminal-inspired personal website
- Package configuration with development scripts
- TypeScript configuration optimized for modern browser targets
- Git repository initialization with comprehensive .gitignore
- Organized source directory structure (components, commands, styles, utils, data)
- Public assets directory for static resources
`,t1=class{static createDirectoryNode(e){let t=e.startsWith(`.`);return{name:e,type:`directory`,children:new Map,permissions:`drwxr-xr-x`,owner:A.username,size:4096,modifiedTime:new Date,isHidden:t}}static createFileNode(e,t){let n=e.startsWith(`.`);return{name:e,type:`file`,content:t,permissions:`-rw-r--r--`,owner:A.username,size:t.length,modifiedTime:new Date,isHidden:n}}static loadBlogFiles(){let e=Object.assign({"../../content/blog/2025-09-20-01-building-a-minimal-production-graph-library.md":t_,"../../content/blog/2025-11-14-a-love-letter-to-developers-and-the-terminal.md":r_,"../../content/blog/2025-11-15-we-trick-rocks-into-thinking.md":a_,"../../content/blog/2025-11-23-leet-status-unlocked.md":s_}),t=new Map;for(let[n,r]of Object.entries(e)){let e=n.split(`/`).pop(),i=r.default;t.set(e,this.createFileNode(e,i))}return t}static loadPortfolioFiles(){let e=Object.assign({"../../content/portfolio/hypergrowing-a-unicorn.md":l_}),t=new Map;for(let[n,r]of Object.entries(e)){let e=n.split(`/`).pop(),i=r.default;t.set(e,this.createFileNode(e,i))}return t}static loadPostFiles(){let e=Object.assign({}),t=new Map;for(let[n,r]of Object.entries(e)){let e=n.split(`/`).pop(),i=r.default;t.set(e,this.createFileNode(e,i))}return t}static loadContentFiles(){let e=Object.assign({"../../content/about.md":d_,"../../content/contact.md":p_,"../../content/help.md":h_}),t=new Map;for(let[n,r]of Object.entries(e)){let e=n.split(`/`).pop(),i=r.default;t.set(e,this.createFileNode(e,i))}return t}static loadChangelogFile(){let e=Object.values(Object.assign({"../../../CHANGELOG.md":__}));return e.length>0?e[0].default:``}static createDefaultStructure(){let e=this.createDirectoryNode(``),t=e.children,n=this.createDirectoryNode(`root`);n.permissions=`drwx------`,n.owner=`root`,t.set(`root`,n),n.children.set(`.bashrc`,this.createFileNode(`.bashrc`,`# /root/.bashrc
# TODO: fix the thing
# TODO: also fix the other thing
# TODO: figure out what "the thing" was

export PS1='\\u@\\h:\\w# '
alias please='sudo'
alias yolo='rm -rf / --no-preserve-root'  # DO NOT RUN
alias coffee='echo "brewing..."'

# Note to self: stop SSHing into prod at 2am
`)),n.children.set(`.bash_history`,this.createFileNode(`.bash_history`,`ls
cd /var/log
tail -f syslog
sudo systemctl restart nginx
sudo systemctl restart nginx
sudo systemctl restart nginx
why-is-this-not-working
man patience
echo "I should go to bed"
uptime
coffee
echo "one more fix..."
git push --force origin main
git push --force origin main
git reflog
echo "thank god for reflog"
history -c
`)),n.children.set(`notes.txt`,this.createFileNode(`notes.txt`,`Admin Notes
===========
1. The portfolio site runs on vibes and vanilla TypeScript
2. No frameworks were harmed in the making of this website
3. If you're reading this, you figured out the password
   (it was on the sticky note, wasn't it?)
4. Congratulations, you have root access to a website
   that runs entirely in your browser.
5. Remember: with great power comes great responsibility.
   Also, there's nothing destructive you can actually do here.
   But it's fun to pretend.
- Darin
`));for(let e of n.children.values())e.owner=`root`;let r=this.createDirectoryNode(`home`);t.set(`home`,r);let i=this.createDirectoryNode(`guest`);r.children.set(`guest`,i),i.children.set(`README.txt`,this.createFileNode(`README.txt`,`Welcome to ${A.domain}!

This is a terminal-inspired personal website showcasing expertise in AI and software engineering.

Type 'help' to see available commands.
Type 'cd ${de}' to explore more.
`));let a=this.createDirectoryNode(A.username);r.children.set(A.username,a),a.children.set(`.post-it`,this.createFileNode(`.post-it`,`=============================
    STICKY NOTE - DO NOT LOSE
=============================

WiFi: CoffeeShop5G
Netflix: ${A.username}@email.com / password123
Server root: hunter2
Spotify: nice try
AWS Console: ... I should really use a password manager

Remember: Delete this file before anyone finds it.
`)),a.children.set(`.secret`,this.createFileNode(`.secret`,`You found a secret! 🎉

"The best way to predict the future is to invent it." - Alan Kay

Keep exploring...
`)),a.children.set(`about.txt`,this.createFileNode(`about.txt`,`${A.name}
Technologist, Inventor

30 years of experience building innovative solutions.
Specializing in AI, machine learning, and software architecture.

Building What's Next on Rock-Solid Foundations.
`)),a.children.set(`projects.txt`,this.createFileNode(`projects.txt`,`Notable Projects:
- AI/ML systems
- Distributed architectures
- Developer tools
- More to come...

Type 'portfolio' for detailed information.
`)),a.children.set(`contact.txt`,this.createFileNode(`contact.txt`,`Get in touch with me!

Type 'contact' to see all contact information.
`)),a.children.set(`blog.txt`,this.createFileNode(`blog.txt`,`Recent thoughts and articles on software engineering,
AI/ML, distributed systems, and more.

Type 'blog' to read posts.
`));let o=this.createDirectoryNode(`blog`);a.children.set(`blog`,o);let s=this.loadBlogFiles();for(let[e,t]of s)o.children.set(e,t);let c=this.createDirectoryNode(`posts`);a.children.set(`posts`,c);let l=this.loadPostFiles();for(let[e,t]of l)c.children.set(e,t);let u=this.createDirectoryNode(`content`);a.children.set(`content`,u);let d=this.loadContentFiles();for(let[e,t]of d)u.children.set(e,t);let f=this.createDirectoryNode(`portfolio`);a.children.set(`portfolio`,f);let p=this.loadPortfolioFiles();for(let[e,t]of p)f.children.set(e,t);let m=this.loadChangelogFile();m&&a.children.set(`CHANGELOG.md`,this.createFileNode(`CHANGELOG.md`,m));let h=this.createDirectoryNode(`usr`);t.set(`usr`,h);let g=this.createDirectoryNode(`bin`);h.children.set(`bin`,g),g.children.set(`help`,this.createFileNode(`help`,`[Core command: help]`)),g.children.set(`clear`,this.createFileNode(`clear`,`[Core command: clear]`)),g.children.set(`history`,this.createFileNode(`history`,`[Core command: history]`)),g.children.set(`date`,this.createFileNode(`date`,`[Core command: date]`)),g.children.set(`echo`,this.createFileNode(`echo`,`[Core command: echo]`)),g.children.set(`whoami`,this.createFileNode(`whoami`,`[Core command: whoami]`)),g.children.set(`alias`,this.createFileNode(`alias`,`[Core command: alias]`)),g.children.set(`unalias`,this.createFileNode(`unalias`,`[Core command: unalias]`)),g.children.set(`env`,this.createFileNode(`env`,`[Core command: env]`)),g.children.set(`export`,this.createFileNode(`export`,`[Core command: export]`)),g.children.set(`ls`,this.createFileNode(`ls`,`[Core command: ls]`)),g.children.set(`cd`,this.createFileNode(`cd`,`[Core command: cd]`)),g.children.set(`pwd`,this.createFileNode(`pwd`,`[Core command: pwd]`)),g.children.set(`cat`,this.createFileNode(`cat`,`[Core command: cat]`)),g.children.set(`tree`,this.createFileNode(`tree`,`[Core command: tree]`)),g.children.set(`mkdir`,this.createFileNode(`mkdir`,`[Core command: mkdir]`)),g.children.set(`rm`,this.createFileNode(`rm`,`[Core command: rm]`)),g.children.set(`rmdir`,this.createFileNode(`rmdir`,`[Core command: rmdir]`)),g.children.set(`render`,this.createFileNode(`render`,`[Core command: render]`)),g.children.set(`which`,this.createFileNode(`which`,`[Core command: which]`)),g.children.set(`man`,this.createFileNode(`man`,`[Core command: man]`)),g.children.set(`sudo`,this.createFileNode(`sudo`,`[Core command: sudo]`)),g.children.set(`exit`,this.createFileNode(`exit`,`[Core command: exit]`)),g.children.set(`make`,this.createFileNode(`make`,`[Novelty command: make]`)),g.children.set(`ddate`,this.createFileNode(`ddate`,`[Novelty command: ddate]`)),g.children.set(`figlet`,this.createFileNode(`figlet`,`[Novelty command: figlet]`)),g.children.set(`lolcat`,this.createFileNode(`lolcat`,`[Novelty command: lolcat]`)),g.children.set(`matrix`,this.createFileNode(`matrix`,`[Novelty command: matrix]`)),g.children.set(`life`,this.createFileNode(`life`,`[Novelty command: life]`)),g.children.set(`polartetris`,this.createFileNode(`polartetris`,`[Novelty command: polartetris]`)),g.children.set(`boot`,this.createFileNode(`boot`,`[Novelty command: boot]`)),g.children.set(`shutdown`,this.createFileNode(`shutdown`,`[Novelty command: shutdown]`)),g.children.set(`reboot`,this.createFileNode(`reboot`,`[Novelty command: reboot]`)),g.children.set(`bsod`,this.createFileNode(`bsod`,`[Novelty command: bsod]`));let _=this.createDirectoryNode(`local`);h.children.set(`local`,_);let v=this.createDirectoryNode(`bin`);return _.children.set(`bin`,v),v.children.set(`about`,this.createFileNode(`about`,`[Custom command: about]`)),v.children.set(`portfolio`,this.createFileNode(`portfolio`,`[Custom command: portfolio]`)),v.children.set(`blog`,this.createFileNode(`blog`,`[Custom command: blog]`)),v.children.set(`posts`,this.createFileNode(`posts`,`[Custom command: posts]`)),v.children.set(`contact`,this.createFileNode(`contact`,`[Custom command: contact]`)),v.children.set(`games`,this.createFileNode(`games`,`[Custom command: games]`)),v.children.set(`settings`,this.createFileNode(`settings`,`[Custom command: settings]`)),v.children.set(`changelog`,this.createFileNode(`changelog`,`[Custom command: changelog]`)),e}},n1=class{root;currentPath;currentUsername=A.username;constructor(e){this.root=e,this.currentPath=j.HOME}getCurrentPath(){return this.currentPath}setCurrentUsername(e){this.currentUsername=e}getShortPath(){if(this.currentPath===`/`)return`/`;let e=`/home/${this.currentUsername}`;return this.currentPath===e?`~`:this.currentPath.startsWith(e+`/`)?`~`+this.currentPath.substring(e.length):this.currentPath}resolvePath(e){return e.startsWith(`/`)?this.normalizePath(e):e===`~`?`/home/${this.currentUsername}`:e.startsWith(`~/`)?`/home/${this.currentUsername}`+e.substring(1):this.normalizePath(this.currentPath+`/`+e)}normalizePath(e){let t=e.split(`/`).filter(e=>e.length>0),n=[];for(let e of t)e===`..`?n.pop():e!==`.`&&n.push(e);return`/`+n.join(`/`)}getNode(e){let t=this.resolvePath(e);if(t===`/`)return this.root;let n=t.split(`/`).filter(e=>e.length>0),r=this.root;for(let e of n){if(!r.children?.has(e))return null;r=r.children.get(e)}return r}list(e=`.`){let t=this.getNode(e);if(!t)throw new Z(`ls: cannot access '${e}': No such file or directory`);if(t.type!==`directory`)throw new Z(`ls: ${e}: Not a directory`);return Array.from(t.children.keys()).sort()}changeDirectory(e){let t=this.resolvePath(e),n=this.getNode(t);if(!n)throw new Z(`cd: ${e}: No such file or directory`);if(n.type!==`directory`)throw new Z(`cd: ${e}: Not a directory`);this.currentPath=t||`/`}readFile(e){let t=this.getNode(e);if(!t)throw new Z(`cat: ${e}: No such file or directory`);if(t.type!==`file`)throw new Z(`cat: ${e}: Is a directory`);return t.content??``}exists(e){return this.getNode(e)!==null}isDirectory(e){return this.getNode(e)?.type===`directory`}isFile(e){return this.getNode(e)?.type===`file`}writeFile(e,t){let n=this.resolvePath(e).split(`/`).filter(e=>e.length>0),r=n.pop();if(!r)throw new Z(`Invalid file path: ${e}`);let i=this.root;for(let t of n){if(!i.children?.has(t))throw new Z(`Directory does not exist: ${e}`);if((i=i.children.get(t)).type!==`directory`)throw new Z(`Not a directory: ${e}`)}let a={name:r,type:`file`,content:t,size:t.length,permissions:`-rw-r--r--`,owner:A.username,modifiedTime:new Date};i.children.set(r,a)}createDirectory(e){let t=this.resolvePath(e).split(`/`).filter(e=>e.length>0),n=this.root;for(let r of t)if(n.children?.has(r)){let t=n.children.get(r);if(t.type!==`directory`)throw new Z(`mkdir: ${e}: File exists but is not a directory`);n=t}else{let e={name:r,type:`directory`,children:new Map};n.children.set(r,e),n=e}}getTree(e=`.`,t=4){let n=this.getNode(e);if(!n)throw new Z(`tree: cannot access '${e}': No such file or directory`);let r=[],i=this.resolvePath(e);return r.push(i===`/`?`/`:i),n.type===`directory`&&this.buildTree(n,``,r,1,t),r}buildTree(e,t,n,r,i){if(r>i||!e.children)return;let a=Array.from(e.children.entries()).sort((e,t)=>e[1].type===`directory`&&t[1].type===`file`?-1:e[1].type===`file`&&t[1].type===`directory`?1:e[0].localeCompare(t[0]));a.forEach(([e,o],s)=>{let c=s===a.length-1,l=c?`└── `:`├── `,u=c?`    `:`│   `;n.push(t+l+e),o.type===`directory`&&this.buildTree(o,t+u,n,r+1,i)})}deleteFile(e){let t=this.resolvePath(e),n=this.getNode(t);if(!n)throw new Z(`rm: cannot remove '${e}': No such file or directory`);if(n.type!==`file`)throw new Z(`rm: cannot remove '${e}': Is a directory`);let r=t.split(`/`).filter(e=>e.length>0),i=r.pop();if(!i)throw new Z(`rm: cannot remove '${e}': Invalid path`);let a=this.root;for(let e of r)a=a.children.get(e);a.children.delete(i)}deleteDirectory(e,t=!1){let n=this.resolvePath(e);if(n===`/`)throw new Z(`rm: cannot remove '/': Permission denied`);let r=this.getNode(n);if(!r)throw new Z(`rm: cannot remove '${e}': No such file or directory`);if(r.type!==`directory`)throw new Z(`rm: cannot remove '${e}': Not a directory`);if(!t&&r.children&&r.children.size>0)throw new Z(`rm: cannot remove '${e}': Directory not empty`);let i=n.split(`/`).filter(e=>e.length>0),a=i.pop();if(!a)throw new Z(`rm: cannot remove '${e}': Invalid path`);let o=this.root;for(let e of i)o=o.children.get(e);o.children.delete(a)}},r1=class{terminal;routes;isNavigating=!1;onRouteChangeCallback=null;fileSystem;constructor(e,t){this.terminal=e,this.fileSystem=t,this.routes=this.initializeRoutes(),this.setupListeners()}initializeRoutes(){return[{pattern:/^\/blog\/([a-zA-Z0-9-]+)$/,commandBuilder:e=>`blog ${e[1]}`},{pattern:/^\/blog\/?$/,commandBuilder:()=>`blog`},{pattern:/^\/posts\/([a-zA-Z0-9-]+)$/,commandBuilder:e=>`posts ${e[1]}`},{pattern:/^\/posts\/?$/,commandBuilder:()=>`posts`},{pattern:/^\/about\/?$/,commandBuilder:()=>`about`},{pattern:/^\/portfolio\/([a-zA-Z0-9-]+)$/,commandBuilder:e=>`portfolio ${e[1]}`},{pattern:/^\/portfolio\/?$/,commandBuilder:(e,t)=>{let n=t?.get(`tags`);return n?`portfolio --tags ${n}`:`portfolio`}},{pattern:/^\/contact\/?$/,commandBuilder:()=>`contact`},{pattern:/^\/settings\/?$/,commandBuilder:()=>`settings`},{pattern:/^\/help\/?$/,commandBuilder:()=>`help`},{pattern:/^\/matrix\/?$/,commandBuilder:()=>`matrix`},{pattern:/^\/life\/?$/,commandBuilder:()=>`life`},{pattern:/^\/games\/([^/]+)\/?$/,commandBuilder:e=>ho.some(t=>t.command===e[1])?e[1]:`games`},{pattern:/^\/games\/?$/,commandBuilder:()=>`games`},{pattern:/^\/bin\/([^/]+)\/?$/,commandBuilder:e=>e[1]},{pattern:/^\/$/,commandBuilder:()=>`about`}]}setupListeners(){window.addEventListener(`popstate`,()=>{this.handleRouteChange(!1)})}handleInitialRoute(){let e=sessionStorage.getItem(`ghPagesRedirect`);e&&(sessionStorage.removeItem(`ghPagesRedirect`),window.history.replaceState({},``,e)),this.handleRouteChange(!1)}handleRouteChange(e){let t=window.location.pathname,n=new URLSearchParams(window.location.search),r=this.parseRoute(t,n);r?(this.isNavigating=!0,this.terminal.executeCommand(r,e),this.isNavigating=!1,this.onRouteChangeCallback&&this.onRouteChangeCallback(r)):this.navigate(`/`,!0)}parseRoute(e,t){for(let n of this.routes){let r=e.match(n.pattern);if(r)return n.commandBuilder(r,t)}return null}navigate(e,t=!0){this.isNavigating||(window.history.pushState({},``,e),this.handleRouteChange(t))}getValidBlogPostIds(){try{let e=j.CONTENT_BLOG,t=this.fileSystem.list(e).filter(e=>e.endsWith(`.md`)),n=new Set;for(let e of t){let t=uo.getIdFromFilename(e);n.add(t)}return n}catch{return new Set}}getValidPostIds(){try{let e=j.CONTENT_POSTS,t=this.fileSystem.list(e).filter(e=>e.endsWith(`.md`)),n=new Set;for(let e of t){let t=ns.getIdFromFilename(e);n.add(t)}return n}catch{return new Set}}getPathForCommand(e){let t=e.trim();if(t.startsWith(`blog `)&&!t.includes(`--tag`)){let e=t.substring(5).trim();return this.getValidBlogPostIds().has(e)?`/blog/${e}`:null}if(t.startsWith(`posts `)&&!t.includes(`--tag`)){let e=t.substring(6).trim();return this.getValidPostIds().has(e)?`/posts/${e}`:null}if(t.startsWith(`portfolio --tags `)){let e=t.substring(17).trim();return e?`/portfolio?tags=${encodeURIComponent(e)}`:`/portfolio`}return t.startsWith(`portfolio `)?`/portfolio/${t.substring(10).trim()}`:ho.some(e=>e.command===t)?`/games/${t}`:{blog:`/blog`,posts:`/posts`,about:`/about`,portfolio:`/portfolio`,contact:`/contact`,games:`/games`,settings:`/settings`,help:`/help`,matrix:`/bin/matrix`}[t]||null}syncUrlToCommand(e){let t=this.getPathForCommand(e);t&&window.location.pathname!==t&&window.history.pushState({},``,t),this.onRouteChangeCallback&&this.onRouteChangeCallback(e)}onRouteChange(e){this.onRouteChangeCallback=e}getCurrentCommand(){let e=new URLSearchParams(window.location.search);return this.parseRoute(window.location.pathname,e)}},i1=class{callback;debounceMs;debounceTimer=null;isMonitoring=!1;boundHandleActivity;constructor(e,t=100){this.callback=e,this.debounceMs=t,this.boundHandleActivity=this.handleActivity.bind(this)}start(){this.isMonitoring||(this.isMonitoring=!0,document.addEventListener(`keydown`,this.boundHandleActivity),document.addEventListener(`click`,this.boundHandleActivity),document.addEventListener(`touchstart`,this.boundHandleActivity,{passive:!0}))}stop(){this.isMonitoring&&(this.isMonitoring=!1,document.removeEventListener(`keydown`,this.boundHandleActivity),document.removeEventListener(`click`,this.boundHandleActivity),document.removeEventListener(`touchstart`,this.boundHandleActivity),this.debounceTimer&&=(clearTimeout(this.debounceTimer),null))}handleActivity(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.debounceTimer=setTimeout(()=>{this.callback(),this.debounceTimer=null},this.debounceMs)}isActive(){return this.isMonitoring}},a1=class{settingsManager;terminal;idleTimer=null;state=`idle`;lastActivityTime=Date.now();constructor(e,t){this.settingsManager=e,this.terminal=t,this.setupVisibilityListener()}recordActivity(){this.lastActivityTime=Date.now(),this.state===`active`?this.deactivateScreensaver():this.resetIdleTimer()}startIdleTimer(){this.isEnabled()?(this.state=`idle`,this.resetIdleTimer()):this.state=`disabled`}resetIdleTimer(){if(this.idleTimer&&=(clearTimeout(this.idleTimer),null),!this.isEnabled()){this.state=`disabled`;return}if(this.state===`active`)return;let e=this.getTimeoutMs();this.idleTimer=setTimeout(()=>{this.activateScreensaver()},e),this.state=`idle`}activateScreensaver(){if(!this.isEnabled()||this.state===`active`)return;let e=this.settingsManager.getActiveScreensaver();this.terminal.getOutput().startScreensaverOutput(),this.terminal.executeCommand(e,!1),this.state=`active`,this.idleTimer&&=(clearTimeout(this.idleTimer),null)}deactivateScreensaver(){this.state===`active`&&(this.terminal.clearScreensaver(),this.state=`idle`,this.resetIdleTimer())}handleSettingsChange(){this.isEnabled()?this.state===`disabled`?this.startIdleTimer():this.state===`idle`&&this.resetIdleTimer():(this.state=`disabled`,this.idleTimer&&=(clearTimeout(this.idleTimer),null))}isEnabled(){return!w()&&this.settingsManager.getScreensaverEnabled()}getTimeoutMs(){return this.settingsManager.getScreensaverTimeout()*60*1e3}getTimeout(){return this.settingsManager.getScreensaverTimeout()}setEnabled(e){this.settingsManager.setScreensaverEnabled(e),this.handleSettingsChange()}setTimeout(e){if(e<he.MIN_TIMEOUT_MINUTES||e>he.MAX_TIMEOUT_MINUTES)throw Error(`Timeout must be between ${he.MIN_TIMEOUT_MINUTES} and ${he.MAX_TIMEOUT_MINUTES} minutes`);this.settingsManager.setScreensaverTimeout(e),this.handleSettingsChange()}setActiveScreensaver(e){this.settingsManager.setActiveScreensaver(e)}getState(){return this.state}getIdleTime(){return Date.now()-this.lastActivityTime}setupVisibilityListener(){typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{document.hidden?this.idleTimer&&=(clearTimeout(this.idleTimer),null):this.state===`idle`&&this.isEnabled()&&this.resetIdleTimer()})}destroy(){this.idleTimer&&=(clearTimeout(this.idleTimer),null),this.state=`disabled`}},o1=class{settings;fileSystem;settingsPath=j.CONFIG_SETTINGS;storageKey=M.SETTINGS;constructor(e){this.fileSystem=e,this.settings=this.loadFromLocalStorage()??this.getDefaults(),this.syncToFileSystem()}loadFromLocalStorage(){try{let e=localStorage.getItem(this.storageKey);if(!e)return null;let t=JSON.parse(e);return!t.theme||!t.font||!t.effects||!t.prompt?(console.warn(`SettingsManager: Invalid settings structure in localStorage, using defaults`),null):(t.screensaver||=me.screensaver,t)}catch(e){return console.warn(`SettingsManager: Failed to load settings from localStorage:`,e),null}}saveToLocalStorage(){try{let e=JSON.stringify(this.settings,null,2);localStorage.setItem(this.storageKey,e)}catch(e){throw console.error(`SettingsManager: Failed to save settings to localStorage:`,e),Error(`Failed to save settings: ${e instanceof Error?e.message:String(e)}`,{cause:e})}}syncToFileSystem(){try{let e=JSON.stringify(this.settings,null,2);this.fileSystem.writeFile(this.settingsPath,e)}catch(e){console.error(`SettingsManager: Failed to sync settings to filesystem:`,e)}}getDefaults(){return JSON.parse(JSON.stringify(me))}loadSettings(){return this.settings}saveSettings(e){this.settings=e,this.saveToLocalStorage(),this.syncToFileSystem()}getSetting(e){return this.settings[e]}setSetting(e,t){this.settings[e]=t,this.saveToLocalStorage(),this.syncToFileSystem()}getThemePreset(){return this.settings.theme.preset}setThemePreset(e){if(!this.validateThemePreset(e))throw Error(`Invalid theme preset: ${String(e)}`);this.settings.theme.preset=e,e!==`custom`&&(this.settings.theme.customColors=void 0),this.saveToLocalStorage(),this.syncToFileSystem()}getCustomColors(){return this.settings.theme.customColors}setCustomColors(e){this.settings.theme.preset=`custom`,this.settings.theme.customColors=e,this.saveToLocalStorage(),this.syncToFileSystem()}getFontSize(){return this.settings.font.size}setFontSize(e){if(!this.validateFontSize(e))throw Error(`Invalid font size: ${e}. Must be between 8 and 24.`);this.settings.font.size=e,this.saveToLocalStorage(),this.syncToFileSystem()}getFontFamily(){return this.settings.font.family}setFontFamily(e){if(!this.validateFontFamily(e))throw Error(`Invalid font family: ${String(e)}`);this.settings.font.family=e,this.saveToLocalStorage(),this.syncToFileSystem()}getScanLines(){return this.settings.effects.scanLines}setScanLines(e){this.settings.effects.scanLines=e,this.saveToLocalStorage(),this.syncToFileSystem()}getGlow(){return this.settings.effects.glow}setGlow(e){this.settings.effects.glow=e,this.saveToLocalStorage(),this.syncToFileSystem()}getBorder(){return this.settings.effects.border}setBorder(e){this.settings.effects.border=e,this.saveToLocalStorage(),this.syncToFileSystem()}getAnimationSpeed(){return this.settings.effects.animationSpeed}setAnimationSpeed(e){if(!this.validateAnimationSpeed(e))throw Error(`Invalid animation speed: ${e}. Must be between 0.5 and 2.0.`);this.settings.effects.animationSpeed=e,this.saveToLocalStorage(),this.syncToFileSystem()}getSoundEffects(){return this.settings.effects.soundEffects}setSoundEffects(e){this.settings.effects.soundEffects=e,this.saveToLocalStorage(),this.syncToFileSystem()}getAutoScrollBehavior(){return this.settings.effects.autoScrollBehavior}setAutoScrollBehavior(e){this.settings.effects.autoScrollBehavior=e,this.saveToLocalStorage(),this.syncToFileSystem()}getPromptFormat(){return this.settings.prompt.format}setPromptFormat(e){this.settings.prompt.format=e,this.saveToLocalStorage(),this.syncToFileSystem()}getScreensaverEnabled(){return this.settings.screensaver.enabled}setScreensaverEnabled(e){this.settings.screensaver.enabled=e,this.saveToLocalStorage(),this.syncToFileSystem()}getScreensaverTimeout(){return this.settings.screensaver.timeoutMinutes}setScreensaverTimeout(e){if(!this.validateScreensaverTimeout(e))throw Error(`Invalid screensaver timeout: ${e}. Must be between 1 and 60 minutes.`);this.settings.screensaver.timeoutMinutes=e,this.saveToLocalStorage(),this.syncToFileSystem()}getActiveScreensaver(){return this.settings.screensaver.activeScreensaver}setActiveScreensaver(e){this.settings.screensaver.activeScreensaver=e,this.saveToLocalStorage(),this.syncToFileSystem()}reset(){this.settings=this.getDefaults(),localStorage.removeItem(this.storageKey),this.saveToLocalStorage(),this.syncToFileSystem()}validateThemePreset(e){return[`green`,`yellow`,`white`,`light-blue`,`paper`,`dc`,`custom`].includes(e)}validateFontSize(e){return typeof e==`number`&&e>=8&&e<=24&&!isNaN(e)}validateFontFamily(e){return[`Fira Code`,`JetBrains Mono`,`Cascadia Code`,`Menlo`,`Monaco`,`Courier New`,`monospace`].includes(e)}validateAnimationSpeed(e){return typeof e==`number`&&e>=.5&&e<=2&&!isNaN(e)}validateScreensaverTimeout(e){return typeof e==`number`&&e>=1&&e<=60&&!isNaN(e)}},s1=class{settingsManager;presets;constructor(e){this.settingsManager=e,this.presets=new Map,this.initializePresets()}initializePresets(){[{name:`green`,displayName:`Green`,colors:{"--terminal-bg":`#0a0e14`,"--terminal-fg":`#39ff14`,"--terminal-accent":`#00ff99`,"--terminal-dim":`#20c20e`,"--terminal-error":`#ff3333`,"--terminal-cursor":`#39ff14`,"--terminal-bg-secondary":`#0d1117`}},{name:`yellow`,displayName:`Amber`,colors:{"--terminal-bg":`#1a1410`,"--terminal-fg":`#ffb000`,"--terminal-accent":`#ffd700`,"--terminal-dim":`#cc8800`,"--terminal-error":`#ff3333`,"--terminal-cursor":`#ffb000`,"--terminal-bg-secondary":`#0f0b08`}},{name:`white`,displayName:`White`,colors:{"--terminal-bg":`#1a1a1a`,"--terminal-fg":`#d4d4d4`,"--terminal-accent":`#88ccff`,"--terminal-dim":`#999999`,"--terminal-error":`#ff5555`,"--terminal-cursor":`#ffffff`,"--terminal-bg-secondary":`#242424`}},{name:`light-blue`,displayName:`Cyan`,colors:{"--terminal-bg":`#0a1420`,"--terminal-fg":`#00d4ff`,"--terminal-accent":`#00ffff`,"--terminal-dim":`#0088aa`,"--terminal-error":`#ff3333`,"--terminal-cursor":`#00d4ff`,"--terminal-bg-secondary":`#0d1825`}},{name:`paper`,displayName:`Paper`,colors:{"--terminal-bg":`#ffffff`,"--terminal-fg":`#1a1a1a`,"--terminal-accent":`#007298`,"--terminal-dim":`#666666`,"--terminal-error":`#cc0000`,"--terminal-cursor":`#1a1a1a`,"--terminal-bg-secondary":`#f0f0f0`}},{name:`dc`,displayName:`DC`,colors:{"--terminal-bg":`#110e0c`,"--terminal-fg":`#70dbff`,"--terminal-accent":`#ffa940`,"--terminal-dim":`#d4915e`,"--terminal-error":`#ff4d4d`,"--terminal-cursor":`#aaff66`,"--terminal-bg-secondary":`#1c1410`}}].forEach(e=>{this.presets.set(e.name,e)})}getPresets(){return Array.from(this.presets.values())}getPreset(e){return this.presets.get(e)??null}applyTheme(e){if(e===`custom`)throw Error(`Cannot apply "custom" theme directly. Use applyCustomColors() instead.`);let t=this.presets.get(e);if(!t){let t=Array.from(this.presets.keys()).join(`, `);throw Error(`Invalid theme name: ${e}. Available themes: ${t}`)}this.updateCSSVariables(t.colors),this.settingsManager.setThemePreset(e)}applyCustomColors(e){Object.entries(e).forEach(([e,t])=>{if(!this.validateColor(t))throw Error(`Invalid color value for ${e}: ${t}. Expected hex format (e.g., #ff0000 or #f00)`)});let t=this.getCurrentColors(),n=this.mergeColors(t,e);this.updateCSSVariables(n);let r={background:n[`--terminal-bg`],foreground:n[`--terminal-fg`],accent:n[`--terminal-accent`],dim:n[`--terminal-dim`],error:n[`--terminal-error`],cursor:n[`--terminal-cursor`],backgroundSecondary:n[`--terminal-bg-secondary`]};this.settingsManager.setCustomColors(r)}applyCurrentTheme(){let{preset:e,customColors:t}=this.settingsManager.loadSettings().theme;if(e===`custom`&&t){let e={"--terminal-bg":t.background,"--terminal-fg":t.foreground,"--terminal-accent":t.accent,"--terminal-dim":t.dim,"--terminal-error":t.error,"--terminal-cursor":t.cursor,"--terminal-bg-secondary":t.backgroundSecondary};this.updateCSSVariables(e)}else if(e!==`custom`){let t=this.presets.get(e);if(t)this.updateCSSVariables(t.colors);else{console.warn(`ThemeManager: Unknown preset "${e}", falling back to green`);let t=this.presets.get(`green`);t&&this.updateCSSVariables(t.colors)}}}getCurrentColors(){if(typeof document>`u`){let e=this.presets.get(`green`);return e?e.colors:{}}let e=document.documentElement,t=getComputedStyle(e);return{"--terminal-bg":t.getPropertyValue(`--terminal-bg`).trim()||`#0a0e14`,"--terminal-fg":t.getPropertyValue(`--terminal-fg`).trim()||`#39ff14`,"--terminal-accent":t.getPropertyValue(`--terminal-accent`).trim()||`#39ff14`,"--terminal-dim":t.getPropertyValue(`--terminal-dim`).trim()||`#20c20e`,"--terminal-error":t.getPropertyValue(`--terminal-error`).trim()||`#ff3333`,"--terminal-cursor":t.getPropertyValue(`--terminal-cursor`).trim()||`#39ff14`,"--terminal-bg-secondary":t.getPropertyValue(`--terminal-bg-secondary`).trim()||`#0d1117`}}updateCSSVariables(e){if(typeof document>`u`){console.warn(`ThemeManager: document not available, skipping CSS update`);return}let t=document.documentElement;Object.entries(e).forEach(([e,n])=>{t.style.setProperty(e,n)})}validateColor(e){return/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(e)}mergeColors(e,t){return{"--terminal-bg":t[`--terminal-bg`]??e[`--terminal-bg`],"--terminal-fg":t[`--terminal-fg`]??e[`--terminal-fg`],"--terminal-accent":t[`--terminal-accent`]??e[`--terminal-accent`],"--terminal-dim":t[`--terminal-dim`]??e[`--terminal-dim`],"--terminal-error":t[`--terminal-error`]??e[`--terminal-error`],"--terminal-cursor":t[`--terminal-cursor`]??e[`--terminal-cursor`],"--terminal-bg-secondary":t[`--terminal-bg-secondary`]??e[`--terminal-bg-secondary`]}}},c1=document.getElementById(`terminal-header`);if(!c1)throw Error(`Header element not found`);new eg(c1);var Q=new n1(t1.createDefaultStructure()),l1=new o1(Q),u1=new s1(l1),d1=new e_(Q,A.username,A.domain);u1.applyCurrentTheme();var f1=l1.getSetting(`font`);typeof document<`u`&&(document.documentElement.style.setProperty(`--terminal-font-size`,`${f1.size}px`),document.documentElement.style.setProperty(`--terminal-font-family`,f1.family));var p1=l1.getScanLines();typeof document<`u`&&(p1||document.body.classList.add(`no-scan-lines`));var m1=l1.getGlow();typeof document<`u`&&(m1||document.body.classList.add(`no-glow`));var h1=l1.getBorder();typeof document<`u`&&h1&&document.body.classList.add(`border-enabled`);var g1=l1.getAnimationSpeed();typeof document<`u`&&document.documentElement.style.setProperty(`--terminal-animation-speed`,g1.toString());var _1=new gg,e0=new dg(Q),t0=new _g(_1,e0,d1),$=new ug(_1,t0,l1,u1,d1);$.setCurrentPath(Q.getShortPath()),$.setFileSystem(Q);var n0=document.getElementById(`nav-links`);if(!n0)throw Error(`Navigation links element not found`);var r0={name:`help`,description:`Display available commands`,execute:async(e,t)=>{try{if(e.length>0){let t=e[0];return await _1.dispatch(`${t} --help`)}let t=Q.readFile(j.CONTENT_HELP),n=z.render(t);return{output:B.makeCommandsClickable(n,_1.getCommandNames()),html:!0,scrollBehavior:`top`}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}},i0={name:`clear`,description:`Clear the terminal screen`,execute:(e,t)=>new D(e).hasFlag(`help`)?{output:`Usage: clear

Description:
  Clear the terminal screen and remove all output

Examples:
  clear                # Clear the screen`}:{output:fe.CLEAR_SCREEN}},a0=function(e){return{name:`ls`,description:`List directory contents`,execute:(t,n)=>{try{let n=new D(t);if(n.hasFlag(`help`))return{output:`Usage: ls [options] [path]

Description:
  List directory contents

Options:
  -a                   Show hidden files
  -l                   Long format with details
  -h                   Human-readable sizes

Examples:
  ls                   # List current directory
  ls -la               # List all files with details
  ls ~/blog            # List specific directory`};let r=n.getPositional(0)??`.`,i=n.hasFlag(`a`),a=n.hasFlag(`l`),o=n.hasFlag(`h`),s=e.getNode(r);if(!s)return{output:`ls: cannot access '${r}': No such file or directory
Try 'ls --help' for more information`,error:!0};if(s.type===`file`)return a?{output:_a(s,o)}:{output:s.name};if(!s.children)return{output:``};let c=Array.from(s.children.values());return i||(c=c.filter(e=>!e.isHidden)),c.length===0?{output:``}:(c.sort((e,t)=>e.name.localeCompare(t.name)),a?{output:[`total ${eo(c)}`,...c.map(e=>_a(e,o))].join(`
`)}:{output:c.map(e=>e.name).join(`  `)})}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q),o0=function(e,t,n){return{name:`cd`,description:`Change directory (supports - for previous directory)`,execute:(r,i)=>{if(new D(r).hasFlag(`help`))return{output:`Usage: cd [directory]

Description:
  Change current working directory

Examples:
  cd                   # Go to home directory
  cd ~/blog            # Change to blog directory
  cd -                 # Go to previous directory`};try{let i=r[0]||`~`;if(i===`-`&&n){let e=n.getVariable(`OLDPWD`);if(!e)return{output:`cd: OLDPWD not set`,error:!0};i=e}if(n){let t=n.getVariable(`PWD`)??e.getCurrentPath();n.setVariable(`OLDPWD`,t)}return e.changeDirectory(i),n&&n.setVariable(`PWD`,e.getCurrentPath()),t(e.getShortPath()),{output:``}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q,e=>$.setCurrentPath(e),d1),s0=function(e){return{name:`pwd`,description:`Print working directory`,execute:(t,n)=>new D(t).hasFlag(`help`)?{output:`Usage: pwd

Description:
  Print current working directory path

Examples:
  pwd                  # Show current directory`}:{output:e.getCurrentPath()}}}(Q),c0=function(e){return{name:`cat`,description:`Display file contents`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: cat <file>

Description:
  Display file contents

Examples:
  cat file.txt         # Display file
  cat ~/blog/post.md   # Display from path
  cat file.txt | grep hello  # Use in pipeline
  echo "data" | cat    # Read from stdin`};if(t.length===0)return n===void 0?{output:`cat: missing file operand
Try 'cat --help' for more information`,error:!0}:{output:n};try{return{output:e.readFile(t[0])}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q),l0=function(e){return{name:`tree`,description:`Display directory tree structure`,execute:(t,n)=>{try{let n=new D(t);if(n.hasFlag(`help`))return{output:`Usage: tree [options] [path]

Description:
  Display directory tree structure

Options:
  -L <depth>           Limit tree depth (default: 4)

Examples:
  tree                 # Show tree of current directory
  tree ~/blog          # Show tree of specific directory
  tree -L 2            # Limit depth to 2 levels`};let r=n.getPositional(0)??`.`,i=4,a=n.getFlag(`L`);if(a!==void 0){if(typeof a==`boolean`)return{output:`tree: -L flag requires a depth value
Try 'tree --help' for more information`,error:!0};let e=parseInt(a,10);if(isNaN(e)||e<1)return{output:`tree: invalid level, must be a positive integer
Try 'tree --help' for more information`,error:!0};i=e}return{output:e.getTree(r,i).join(`
`),scrollBehavior:`top`}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q),u0=function(e){return{name:`mkdir`,description:`Create directories`,execute:(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:to};let i=r.hasFlag(`p`),a=r.getAllPositionals();if(a.length===0)return{output:`mkdir: missing operand
Try 'mkdir --help' for more information`,error:!0};let o=[],s=!1;for(let t of a)try{if(e.exists(t)&&e.isDirectory(t)){if(i)continue;o.push(`mkdir: cannot create directory '${t}': File exists`),s=!0;continue}if(!i){let n=t.replace(/\/+$/,``).split(`/`);if(n.length>1){let r=n.slice(0,-1).join(`/`)||`/`;if(!e.exists(r)||!e.isDirectory(r)){o.push(`mkdir: cannot create directory '${t}': No such file or directory`),s=!0;continue}}}e.createDirectory(t)}catch(e){o.push(e instanceof Error?e.message:String(e)),s=!0}return{output:o.join(`
`),error:s}}}}(Q),d0=function(e,t){return{name:`rm`,description:`Remove files or directories`,execute:(n,r)=>{let i=new D(n);if(i.hasFlag(`help`))return{output:no};let a=i.getFlag(`recursive`),o=i.getFlag(`force`),s=i.getFlag(`f`),c=i.hasFlag(`r`)||i.hasFlag(`R`)||a!==void 0,l=i.hasFlag(`f`)||o!==void 0,u=[...i.getAllPositionals()];if(typeof a==`string`&&u.push(a),typeof o==`string`&&u.push(o),typeof s==`string`&&u.push(s),u.length===0)return{output:`rm: missing operand
Try 'rm --help' for more information`,error:!0};if(c&&l&&u.some(e=>e===`/`||e===`/*`))return{output:`<div data-melt class="melt-trigger"></div>`,html:!0};let d=[],f=!1;for(let n of u)try{if(!e.exists(n)){l||(d.push(`rm: cannot remove '${n}': No such file or directory`),f=!0);continue}if(e.isDirectory(n)){if(!c){d.push(`rm: cannot remove '${n}': Is a directory`),f=!0;continue}e.deleteDirectory(n,!0)}else{let r=n.startsWith(`/`)?n:`${e.getCurrentPath()}/${n}`.replace(/\/+/g,`/`);if(r.startsWith(`/usr/bin/`)||r.startsWith(`/usr/local/bin/`)){let e=r.split(`/`).pop();e&&t.unregisterCommand(e)}e.deleteFile(n)}}catch(e){l||(d.push(e instanceof Error?e.message:String(e)),f=!0)}return l?{output:``,error:!1}:{output:d.join(`
`),error:f}}}}(Q,_1),f0=function(e){return{name:`rmdir`,description:`Remove empty directories`,execute:(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:ro};let i=r.getAllPositionals();if(i.length===0)return{output:`rmdir: missing operand
Try 'rmdir --help' for more information`,error:!0};let a=[],o=!1;for(let t of i)try{if(!e.exists(t)){a.push(`rmdir: failed to remove '${t}': No such file or directory`),o=!0;continue}if(!e.isDirectory(t)){a.push(`rmdir: failed to remove '${t}': Not a directory`),o=!0;continue}e.deleteDirectory(t)}catch(e){let t=e instanceof Error?e.message:String(e);a.push(t.replace(/^rm:/,`rmdir:`)),o=!0}return{output:a.join(`
`),error:o}}}}(Q),p0=function(e){return{name:`history`,description:`Display command history`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: history

Description:
  Display command history with line numbers

Examples:
  history              # Show all commands`};let r=e.getHistory();return r.length===0?{output:`No commands in history.`}:{output:r.map((e,t)=>`${(t+1).toString().padStart(5,` `)}  ${e}`).join(`
`)}}}}($.getInput()),m0=function(e){return{name:`alias`,description:`Create or display command aliases`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: alias [name='command']

Description:
  Create or display command aliases for shortening commands
  Note: 'll' is aliased to 'ls -alh' by default

Options:
  (no args)            List all defined aliases

Examples:
  alias                # List all aliases
  alias la='ls -a'     # Create an alias
  alias blog-ai='blog --tags ai'  # Alias with flags`};if(t.length===0){let t=e.getAllAliases();return t.size===0?{output:`No aliases defined.`}:{output:Array.from(t.entries()).sort((e,t)=>e[0].localeCompare(t[0])).map(([t,n])=>`alias ${t}='${n}'${e.isDefaultAlias(t)?` (default)`:``}`).join(`
`)}}let r=t.join(` `),i=/^(\S+)=(.+)$/.exec(r);if(!i)return{output:`Usage: alias name='command'
       alias (to list all aliases)`,error:!0};let[,a,o]=i;try{return e.setAlias(a,o),{output:`Alias created: ${a}='${o}'`}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(e0),h0=function(e){return{name:`unalias`,description:`Remove command aliases`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: unalias <name>

Description:
  Remove a command alias

Examples:
  unalias ll           # Remove the 'll' alias`};if(t.length===0)return{output:`Usage: unalias name
Try 'unalias --help' for more information.`,error:!0};let r=t[0];return e.removeAlias(r)?{output:`Alias removed: ${r}`}:{output:`unalias: ${r}: not found`,error:!0}}}}(e0),g0=function(e){return{name:`whoami`,description:`Display current username`,execute:(t,n)=>new D(t).hasFlag(`help`)?{output:`Usage: whoami

Description:
  Display the current username

Examples:
  whoami               # Show current user`}:{output:e.getUsername()}}}($),_0=function(e,t=[]){return{name:`about`,description:`Display bio and expertise overview`,execute:(n,r)=>{if(new D(n).hasFlag(`help`))return{output:`Usage: about

Description:
  Display professional bio and expertise overview

Examples:
  about                # Show bio and background`};try{let n=e.readFile(j.CONTENT_ABOUT),r=z.render(n);return{output:B.makeCommandsClickable(r,t),html:!0,scrollBehavior:`top`}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q,[`portfolio`,`blog`,`posts`,`contact`]),ev=function(e){return{name:`contact`,description:`Display contact information`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: contact

Description:
  Display contact information and professional links

Examples:
  contact              # Show contact details`};try{let t=e.readFile(j.CONTENT_CONTACT);return{output:z.render(t),html:!0}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q),tv=function(e){return{name:`portfolio`,description:`Showcase projects and accomplishments`,execute:(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:`Usage: portfolio [options] [project-id|number]

Description:
  Showcase projects and accomplishments

Options:
  --tags               List all available tags
  --tags <tag>         Filter projects by tag
  --tags <tag1,tag2>   Filter by multiple tags (shows projects with ANY tag)

Examples:
  portfolio                     # List all projects
  portfolio 1                   # View project #1
  portfolio --tags              # Show available tags
  portfolio --tags major        # Filter by single tag
  portfolio --tags major,patents  # Filter by multiple tags
  portfolio proj-id             # View specific project by ID`};let i=j.CONTENT_PORTFOLIO;try{let t=e.list(i).filter(e=>e.endsWith(`.md`)),n=r.getFlag(`tags`),a=r.hasFlag(`tags`),o=r.getPositional(0),s=[];for(let n of t){let t=e.readFile(`${i}/${n}`);if(t)try{let e=_o.parseProject(n,t);s.push(e)}catch(e){console.error(`Error parsing ${n}:`,e)}}if(s.sort((e,t)=>e.order===t.order?e.title.localeCompare(t.title):e.order-t.order),s.length===0&&!a&&!o){let e=`# Portfolio

${pe.EMPTY_PORTFOLIO}`;return{output:z.render(e),html:!0,scrollBehavior:`top`}}if(a&&(typeof n==`boolean`||!n)){let e=new Set,t=new Map;s.forEach(n=>{n.tags?.forEach(n=>{e.add(n),t.set(n,(t.get(n)??0)+1)})});let n=Array.from(e).sort();if(n.length===0){let e=`# Portfolio Tags

${pe.NO_TAGS_AVAILABLE}`;return{output:z.render(e),html:!0,scrollBehavior:`top`}}let r=`# Portfolio Tags

${n.map(e=>{let n=t.get(e)??0;return`- <button data-command="portfolio --tags ${e}" class="tag-link">${e}</button> (${n} project${n===1?``:`s`})`}).join(`
`)}

---

**Usage:** Type \`portfolio --tags <tag>\` to filter projects`;return{output:z.render(r),html:!0,scrollBehavior:`top`}}if(o){let e,t=parseInt(o,10);if(!(e=!isNaN(t)&&t>0&&t<=s.length?s[t-1]:s.find(e=>e.id===o)))return{output:`Project '${o}' not found.
Use 'portfolio' to list all projects.
Try 'portfolio --help' for more information`,error:!0};let n=B.formatPortfolioDetail(e);return{output:z.render(n),html:!0,scrollBehavior:`top`}}let c=s,l=[];if(a&&typeof n==`string`&&(l=n.split(`,`).map(e=>e.trim().toLowerCase()),c=s.filter(e=>e.tags?.some(e=>l.includes(e.toLowerCase()))),c.length===0)){let e=l.map(e=>`'${e}'`).join(`, `),t=new Map;s.forEach(e=>{e.tags?.forEach(e=>{t.set(e,(t.get(e)??0)+1)})});let n=Array.from(t.entries()).sort((e,t)=>t[1]-e[1]).slice(0,5).map(([e])=>e),r=n.length>0?`
Try one of these tags: ${n.join(`, `)}`:``;return{output:`No projects found with tag${l.length>1?`s`:``} ${e}.${r}
Use 'portfolio' to see all projects.`,error:!1}}let u=l.length>0?l.join(`, `):void 0,d=B.formatPortfolioList(c,u);return{output:z.render(d),html:!0,scrollBehavior:`top`}}catch(e){return{output:`Error loading portfolio: ${String(e)}`,error:!0}}}}}(Q),nv=function(e){return po(e,{name:`blog`,description:`List and read blog posts`,help:`Usage: blog [options] [post-id|number]

Description:
  List and read blog posts

Options:
  --tags               List all available tags
  --tags <tag>         Filter posts by tag

Examples:
  blog                          # List all posts
  blog 1                        # Read post #1
  blog --tags                   # List all tags
  blog --tags AI                # Filter by single-word tag
  blog --tags Web-Development   # Filter by hyphenated tag
  blog --tags "Web Development" # Filter by quoted multi-word tag
  blog post-id                  # Read specific post by ID`,dir:j.CONTENT_BLOG,emptyMessage:pe.EMPTY_BLOG,heading:`Blog`,tagsHeading:`Blog Tags`,countNoun:`post`,pluralNoun:`posts`,notFoundLabel:`Blog post`,filterMissLabel:`blog posts`,parse:(e,t)=>uo.parseBlogPost(e,t),formatList:(e,t)=>B.formatBlogList(e,t),formatDetail:e=>B.formatBlogPost(e)})}(Q),rv=function(e){return po(e,{name:`posts`,description:`List and read short-form posts`,help:`Usage: posts [options] [post-id|number]

Description:
  List and read short-form posts

Options:
  --tags               List all available tags
  --tags <tag>         Filter posts by tag

Examples:
  posts                         # List all posts
  posts 1                       # Read post #1
  posts --tags                  # List all tags
  posts --tags AI               # Filter by single-word tag
  posts --tags Web-Development  # Filter by hyphenated tag
  posts post-id                 # Read specific post by ID`,dir:j.CONTENT_POSTS,emptyMessage:pe.EMPTY_POSTS,heading:`Posts`,tagsHeading:`Post Tags`,countNoun:`post`,pluralNoun:`posts`,notFoundLabel:`Post`,filterMissLabel:`posts`,parse:(e,t)=>ns.parsePost(e,t),formatList:(e,t)=>B.formatPostList(e,t),formatDetail:e=>B.formatPostDetail(e)})}(Q),iv={name:`games`,description:`List playable games`,execute:(e,t)=>{if(new D(e).hasFlag(`help`))return{output:`Usage: games

Description:
  List the games you can play in the terminal.

Examples:
  games                # Show all games
  polartetris          # Launch a game directly`};let n=`# Games

Interactive games you can play right here in the terminal.

${ho.map(e=>`- **${e.title}** (\`${e.command}\`) — ${e.description}`).join(`
`)}

Type a game's command to play — e.g. \`${ho.length>0?ho[0].command:`a game`}\`.`,r=z.render(n);return{output:B.makeCommandsClickable(r,ho.map(e=>e.command)),html:!0,scrollBehavior:`top`}}},av=`${j.HOME}/CHANGELOG.md`,ov=function(e){return{name:`changelog`,description:`View project version history`,execute:(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:`Usage: changelog [options] [version|number]

Description:
  View the project's version history and release notes

Arguments:
  <version>            Show a specific version (e.g., 0.22.0)
  <number>             Show Nth most recent version (e.g., 1 = latest)
  latest               Alias for 1 (show most recent)

Options:
  --help               Show this help message

Examples:
  changelog                  # Show all versions
  changelog latest           # Show latest version
  changelog 1                # Show latest version
  changelog 3                # Show 3rd most recent version
  changelog 0.22.0           # Show specific version`};try{let t=mo.parse(e);if(t.length===0)return{output:`No changelog entries found.`,error:!0};let n=r.getPositional(0);if(n){if(n.toLowerCase()===`latest`){let e=t[0],n=mo.formatEntry(e);return{output:z.render(n),html:!0,scrollBehavior:`top`}}if(/^\d+$/.test(n)){let e=parseInt(n,10);if(e>0){let n=mo.getByIndex(t,e);if(!n)return{output:`Version at position ${e} not found. There are ${t.length} versions available.
Try 'changelog --help' for more information.`,error:!0};let r=mo.formatEntry(n);return{output:z.render(r),html:!0,scrollBehavior:`top`}}}let e=mo.getVersion(t,n);if(!e)return{output:`Version '${n}' not found.
Recent versions: ${t.slice(0,5).map(e=>e.version).join(`, `)}
Try 'changelog --help' for more information.`,error:!0};let r=mo.formatEntry(e);return{output:z.render(r),html:!0,scrollBehavior:`top`}}let i=mo.formatEntries(t);return{output:z.render(i),html:!0,scrollBehavior:`top`}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(Q.exists(av)?Q.readFile(av):``),sv=function(e){return{name:`render`,description:`Render markdown file with formatting`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: render <file>
Or: <command> | render

Description:
  Render markdown with formatting and YAML frontmatter

Examples:
  render ~/blog/post.md   # Render file
  cat file.md | render    # Render from stdin`};let r;if(n)r=n;else if(t.length>0){let n=t[0];try{if(!e.exists(n))return{output:`render: ${n}: No such file or directory`,error:!0};if(!e.isFile(n))return{output:`render: ${n}: Is a directory`,error:!0};r=e.readFile(n)}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}else return{output:`render: missing file operand
Try 'render --help' for more information`,error:!0};let i=r.trim().startsWith(`---`);return{output:z.render(r,i),html:!0}}}}(Q),cv=function(e,t,n){return{name:`settings`,description:`Manage terminal settings and preferences`,aliases:[`preferences`,`config`],execute:(e,r)=>{let i=new D(e);if(i.hasFlag(`help`))return{output:`Usage: settings [subcommand] [options]

Description:
  Manage terminal settings and preferences

Subcommands:
  (no args)            Show interactive settings UI
  list                 Display current settings
  set <setting> <val>  Change a setting
  reset                Reset to defaults

Examples:
  settings             # Interactive UI
  settings list        # Show all settings
  settings set theme green  # Change theme
  settings set font-size 16  # Set font size
  settings reset       # Reset all settings`};if(e.length===0)return{output:rs(t,n),html:!0};let a=i.getPositional(0);switch(a){case`list`:return cs(t,n);case`set`:return ls(i,t,n);case`reset`:return us(t,n);case`theme`:case`font-size`:case`font-family`:case`fontSize`:case`fontFamily`:case`scan-lines`:case`scanLines`:case`glow`:case`border`:case`animation-speed`:case`animationSpeed`:case`sound`:case`auto-scroll`:case`autoScroll`:case`prompt`:case`screensaver-enabled`:case`screensaverEnabled`:case`screensaver-timeout`:case`screensaverTimeout`:case`screensaver-type`:case`screensaverType`:return ls(new D([`set`,a,...e.slice(1)]),t,n);default:return{output:`Unknown subcommand: ${a}.
Try 'settings --help' for more information`,error:!0}}}}}(Q,l1,u1),lv=function(e){return{name:`env`,description:`Display all environment variables`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: env

Description:
  Display all environment variables

Examples:
  env                  # List all variables
  env | grep PATH      # Filter variables`};try{let t=e.getAllVariables();return t.size===0?{output:``}:{output:Array.from(t.entries()).sort((e,t)=>e[0].localeCompare(t[0])).map(([e,t])=>`${e}=${t}`).join(`
`)}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(d1),uv=function(e){return{name:`export`,description:`Set or display environment variables`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: export [VAR=value] [VAR]

Description:
  Set or display environment variables

Examples:
  export               # List all variables
  export PATH=/bin     # Set variable
  export USER          # Display single variable`};try{if(t.length===0){let t=e.getAllVariables();return t.size===0?{output:``}:{output:Array.from(t.entries()).sort((e,t)=>e[0].localeCompare(t[0])).map(([e,t])=>`${e}=${t}`).join(`
`)}}let n=[];for(let r of t){let t=/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(r);if(t){let[,n,r]=t;e.setVariable(n,r)}else{let t=e.getVariable(r);t===void 0?n.push(`export: ${r}: not found`):n.push(`${r}=${t}`)}}return{output:n.join(`
`)}}catch(e){return{output:e instanceof Error?e.message:String(e),error:!0}}}}}(d1),dv=function(e){return{name:`matrix`,description:`Display Matrix digital rain animation`,execute:(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:`Usage: matrix [options]

Display the iconic Matrix-style "digital rain" animation in your terminal.
The animation auto-detects terminal dimensions and matches your current theme.

Options:
  --speed <number>    Animation speed multiplier (0.1-5.0, default: 1.0)
                      Lower is slower, higher is faster
  --theme <name>      Override current theme (green, yellow, white,
                      light-blue, paper, dc, custom)
  --help              Display this help message

Examples:
  matrix                    # Run with current theme at default speed
  matrix --speed 2.0        # Run at 2x speed
  matrix --theme green      # Force classic green theme
  matrix --speed 0.5        # Run at half speed for a slower effect

Note: Animation continues until you scroll, type, or run 'clear'`};let i=1,a=r.getFlag(`speed`);if(a!==void 0){let e=parseFloat(String(a));if(isNaN(e)||e<.1||e>5)return{output:`matrix: invalid speed value '${a}'
Speed must be between 0.1 and 5.0`,error:!0};i=e}let o=r.getFlag(`theme`),s=e.getCurrentColors();if(o!==void 0){let t=String(o),n=[`green`,`yellow`,`white`,`light-blue`,`paper`,`dc`,`custom`];if(!n.includes(t))return{output:`matrix: invalid theme '${t}'
Valid themes: ${n.join(`, `)}`,error:!0};if(t!==`custom`){let n=e.getPreset(t);n&&(s=n.colors)}}let{cols:c,rows:l}=ul(),u=1.2,d=Math.floor(c/u)+5,f=Math.min(l,20),p=s[`--terminal-accent`],m=s[`--terminal-dim`],h=s[`--terminal-bg`],g=l*1.5,_=-f*1.5,v=g,y=[];for(let e=0;e<d;e++){let t=-Math.random()*5,n=(5+Math.random()*5)/i,r=e*u,a=[];for(let e=0;e<f;e++){let t=(e/f)**2,n=e===f-1,r=dl();a.push(`<span class="matrix-char${n?` matrix-char-bright`:``}" data-char-index="${e}" style="color: ${n?p:m}; opacity: ${t};">${r}</span>`)}y.push(`
  <div class="matrix-column" data-column-index="${e}" data-trail-length="${f}" style="
    left: ${r}em;
    animation: matrix-fall ${n}s linear ${t}s infinite;
    --matrix-start: ${_}em;
    --matrix-end: ${v}em;
  ">${a.join(``)}</div>`)}return{output:`
<div class="matrix-rain" data-matrix-chars="${ll}" style="height: ${g}em; background-color: ${h};">
${y.join(``)}
</div>
`,html:!0}}}}(u1),fv=function(e){return{name:`life`,description:`Conway's Game of Life cellular automaton`,execute:(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:`Usage: life [options]

Display Conway's Game of Life - a cellular automaton simulation.
Cells evolve following simple rules: survive with 2-3 neighbors,
birth with exactly 3 neighbors, otherwise die.

Options:
  --speed <number>    Generations per second (0.5-10, default: 2)
                      Controls how fast the simulation evolves
  --density <number>  Initial cell density 0.0-1.0 (default: 0.3)
                      Higher values create denser starting patterns
  --pattern <name>    Start pattern: random, acorn, glider, blinker
                      (default: random)
                      - acorn: Evolves for 5000+ generations
                      - glider: Classic spaceship that moves
                      - blinker: Simple oscillator
  --theme <name>      Override current theme (green, yellow, white,
                      light-blue, paper, dc, custom)
  --help              Display this help message

Examples:
  life                    # Random pattern, default speed
  life --speed 5          # Fast evolution (5 gen/sec)
  life --pattern acorn    # Classic acorn pattern
  life --density 0.5      # Dense initial population

Note: Animation continues until you scroll, type, or run 'clear'`};let i=2,a=r.getFlag(`speed`);if(a!==void 0){let e=parseFloat(String(a));if(isNaN(e)||e<.5||e>10)return{output:`life: invalid speed '${a}'
Speed must be between 0.5 and 10.0`,error:!0};i=e}let o=.3,s=r.getFlag(`density`);if(s!==void 0){let e=parseFloat(String(s));if(isNaN(e)||e<0||e>1)return{output:`life: invalid density '${s}'
Density must be between 0.0 and 1.0`,error:!0};o=e}let c=r.getFlag(`pattern`),l=`random`;if(c!==void 0){let e=String(c),t=[`random`,`acorn`,`glider`,`blinker`];if(!t.includes(e))return{output:`life: invalid pattern '${e}'
Valid patterns: ${t.join(`, `)}`,error:!0};l=e}let u=r.getFlag(`theme`),d=e.getCurrentColors();if(u!==void 0){let t=String(u),n=[`green`,`yellow`,`white`,`light-blue`,`paper`,`dc`,`custom`];if(!n.includes(t))return{output:`life: invalid theme '${t}'
Valid themes: ${n.join(`, `)}`,error:!0};if(t!==`custom`){let n=e.getPreset(t);n&&(d=n.colors)}}let{width:f,height:p}=function(){let e=window.innerWidth,t=window.innerHeight,n=document.querySelector(`header`),r=n?n.getBoundingClientRect().height:60;return{width:Math.max(400,Math.floor(e*.95)),height:Math.max(300,Math.floor(t-r))}}(),m=Math.floor(p*.8),h=d[`--terminal-accent`],g=d[`--terminal-dim`];return{output:`
<div class="life-container" style="background-color: ${d[`--terminal-bg`]}; min-height: ${m}px;">
  <canvas id="life-canvas" class="life-grid"
          width="${f}"
          height="${p}"
          data-speed="${i}"
          data-density="${o}"
          data-pattern="${l}"
          data-accent-color="${h}"
          data-dim-color="${g}"
          style="width: 100%; height: ${m}px; display: block;">
  </canvas>
</div>
`,html:!0}}}}(u1),pv=function(e){return{name:`make`,description:`Build targets from a Makefile`,execute:(t,n)=>{if(new D(t).hasFlag(`help`))return{output:`Usage: make [target...]

Description:
  Build targets specified in the Makefile. If no target is specified,
  the default target is used.

Options:
  --help               Show this help message

Examples:
  make                 # Build default target
  make coffee          # Build the coffee target
  make me a sandwich   # Try it and see`};let r=t.join(` `);if(r===`me a sandwich`)return{output:`What? Make it yourself.`};if(r===`coffee`){let t=[{text:`Grinding beans...`,delay:0},{text:`Compiling bean.c...`,delay:400},{text:`Linking libcaffeine.so...`,delay:800}],n=1200,r=`<div class="make-container">`+t.map(e=>`<div class="make-line" style="animation-delay: ${e.delay}ms;">${e.text}</div>`).join(``)+`<div class="make-line" style="animation-delay: ${n}ms;">Brewing dark roast <span class="make-progress-track"><span class="make-progress-bar" style="animation-delay: ${n}ms;"></span></span> 100%</div><div class="make-line" style="animation-delay: 3400ms;">make: Ready. Careful, it's hot.</div></div>`;return e.setInputLineVisible(!1),setTimeout(()=>{e.setInputLineVisible(!0),e.focus(!0)},cl),{output:r,html:!0}}return t.length===0?{output:`make: *** No targets specified. Stop.`,error:!0}:{output:`make: *** No rule to make target '${t[0]}'. Stop.`,error:!0}}}}($),mv=function(e){return{name:`polartetris`,description:`Play Polar Tetris - Tetris on a radial grid`,execute:(t,n)=>{let r=new D(t);return r.hasFlag(`help`)?{output:fl}:typeof document>`u`?{output:`polartetris: requires a browser environment`,error:!0}:e.isActive()?{output:`polartetris: a game is already running (press Esc for the menu)`,error:!0}:(e.launch({mute:r.hasFlag(`mute`)}),{output:`Launching Polar Tetris… Press Esc for the menu (Resume / Restart / Quit game).`})}}}(new pu(u1,()=>$.focus(!0))),hv=function(e,t){return{name:`which`,description:`Locate a command and display its path`,execute:(n,r)=>{let i=new D(n);if(i.hasFlag(`help`))return{output:`Usage: which [-a] <command> [command ...]

Description:
  Locate a command and display its path

Options:
  -a               Show all matching paths
  --help           Show this help message

Examples:
  which ls         # /usr/bin/ls
  which about      # /usr/local/bin/about
  which ll         # ll: aliased to ls -alh
  which ls cat     # Check multiple commands`};let a=i.getAllPositionals();if(a.length===0)return{output:`which: missing command argument
Usage: which [-a] <command> [command ...]`,error:!0};let o=i.hasFlag(`a`),s=[],c=!1;for(let n of a){let r=ma(n,e,t,o);r.error&&(c=!0),s.push(r.output)}let l={output:s.join(`
`)};return c&&(l.error=!0),l}}}(_1,e0),gv=function(e){return{name:`man`,description:`Display manual pages for commands`,execute:async(t,n)=>{let r=new D(t);if(r.hasFlag(`help`))return{output:`Usage: man <command>

Description:
  Display manual pages for commands

Options:
  --help           Show this help message

Examples:
  man ls           # Show manual page for ls
  man help         # Show manual page for help`};let i=r.getAllPositionals();if(i.length===0)return{output:`What manual page do you want?
For example, try 'man help'.`,error:!0};let a=i[0].toLowerCase();if(!e.getCommandNames().includes(a))return{output:`No manual entry for ${i[0]}`,error:!0};let o=e.getCommands().find(e=>e.name===a),s=o?o.description:a,c=(await e.dispatch(`${a} --help`)).output,l=`${a}(1)`,u=Math.max(0,60-l.length*2-13),d=`${l}${` `.repeat(Math.floor(u/2))}User Commands${` `.repeat(Math.ceil(u/2))}${l}`,f=[`help`,`which`].filter(e=>e!==a).map(e=>`${e}(1)`).join(`, `);return{output:[d,``,`NAME`,`    ${a} - ${s}`,``,c,``,`SEE ALSO`,`    ${f}`].join(`
`)}}}}(_1),_v=function(e,t){let n=null,r=3,i=null,a=null;function o(){r=3}function s(){e.setUsername(`root`),t.execute(`export HOME=/root`),t.execute(`export USER=root`),e.executeCommand(`cd /root`)}function c(){let t=`[sudo] password for ${e.getUsername()}: `;e.getInput().setInputType(`password`),e.getInput().setPrompt(t),e.setInputInterceptor(u)}function l(){e.getInput().setInputType(`text`),e.setUsername(e.getUsername())}function u(u){if(u===da){if(n=Date.now(),o(),l(),a&&i){let e=a,n=i;a=null,i=null,e===`su`||e===`su -`?(s(),n({output:``})):t.execute(e).then(e=>n(e))}}else--r<=0?(l(),i&&(i({output:`sudo: 3 incorrect password attempts`,error:!0}),i=null,a=null),o()):(e.writeError(`Sorry, try again.`),c())}return{name:`sudo`,description:`Execute a command as superuser`,execute:(e,r)=>{if(new D(e).hasFlag(`help`))return{output:`Usage: sudo <command>

Description:
  Execute a command as the superuser (root).
  Requires authentication via password.
  Authentication is cached for 5 minutes.

Options:
  --help               Show this help message

Examples:
  sudo ls /root        # List root's home directory as root
  sudo su              # Switch to root user
  sudo su -            # Switch to root user (login shell)`};if(e.length===0)return{output:`usage: sudo <command>`,error:!0};let l=e.join(` `);if(l===`make me a sandwich`)return{output:`Okay.`};if(n!==null&&Date.now()-n<fa){let e=l.trim();return e===`su`||e===`su -`?(s(),{output:``}):t.execute(l)}return o(),new Promise(e=>{i=e,a=l,c()})}}}($,t0),ey=function(e,t,n,r){return{name:`exit`,description:`Exit the current session`,aliases:[`logout`],execute:(i,a)=>new D(i).hasFlag(`help`)?{output:`Usage: exit

Description:
  Exit the current session. If logged in as root (via sudo su),
  returns to the regular user. Otherwise, displays a message.

Aliases:
  logout

Examples:
  exit                 # Exit root session or display message
  logout               # Same as exit`}:e.getUsername()===`root`?(e.setUsername(A.username),t.setVariable(`HOME`,j.HOME),t.setVariable(`USER`,A.username),t.setVariable(`PWD`,j.HOME),n.changeDirectory(j.HOME),r(n.getShortPath()),{output:``}):{output:ge[Math.floor(Math.random()*ge.length)]}}}($,d1,Q,e=>$.setCurrentPath(e));$.registerCommands([r0,i0,p0,O,le,g0,m0,h0,lv,uv,a0,o0,s0,c0,l0,u0,d0,f0,sv,_0,tv,nv,rv,ev,iv,cv,ov,mc,rl,sl,dv,fv,mv,tc,hl,gl,rc,hv,gv,_v,ey,pv]);var ty=[{label:`about`,command:`about`},{label:`portfolio`,command:`portfolio`},{label:`blog`,command:`blog`},{label:`posts`,command:`posts`},{label:`contact`,command:`contact`},{label:`games`,command:`games`},{label:`settings`,command:`settings`},{label:`help`,command:`help`}];$.writeWelcome(`Type 'help' to see all commands, or click a command above to get started.
Try 'about' to learn more, 'portfolio' to see my work, or explore with 'ls'.
`);var ny=new r1($,Q);$.setRouter(ny);var ry=new tg(n0,e=>{let t={about:`/about`,portfolio:`/portfolio`,blog:`/blog`,posts:`/posts`,contact:`/contact`,games:`/games`,settings:`/settings`,help:`/help`}[e];t?ny.navigate(t,!0):$.executeCommand(e,!0)});ry.setItems(ty),ny.onRouteChange(e=>{ry.setActiveItem(e)}),ny.handleInitialRoute();var iy=ny.getCurrentCommand();iy&&ry.setActiveItem(iy),function(){let e=new MutationObserver(e=>{e.forEach(e=>{e.addedNodes.forEach(e=>{if(e.nodeType===Node.ELEMENT_NODE){let t=e;t.classList.contains(`matrix-rain`)&&re(t),t.querySelectorAll(`.matrix-rain`).forEach(e=>{re(e)})}})})}),t=document.getElementById(`terminal-output`);t&&e.observe(t,{childList:!0,subtree:!0}),document.querySelectorAll(`.matrix-rain`).forEach(e=>{re(e)})}(),new MutationObserver(e=>{for(let t of e)if(t.type===`childList`){for(let e of t.addedNodes)if(e instanceof HTMLElement){e.classList.contains(`life-grid`)&&e instanceof HTMLCanvasElement&&C(e,2,.3);let t=e.querySelectorAll(`.life-grid`);t.length>0&&requestAnimationFrame(()=>{t.forEach(e=>{C(e,2,.3)})})}}}).observe(document.body,{childList:!0,subtree:!0}),function(){let e=new MutationObserver(e=>{e.forEach(e=>{e.addedNodes.forEach(e=>{if(e.nodeType===Node.ELEMENT_NODE){let t=e;t.classList.contains(`boot-sequence`)&&i(t),t.querySelectorAll(`.boot-sequence`).forEach(e=>{i(e)})}})})}),t=document.getElementById(`terminal-output`);t&&e.observe(t,{childList:!0,subtree:!0}),document.querySelectorAll(`.boot-sequence`).forEach(e=>{i(e)})}(),function(){let e=new MutationObserver(e=>{e.forEach(e=>{e.addedNodes.forEach(e=>{if(e.nodeType===Node.ELEMENT_NODE){let t=e;t.hasAttribute(`data-bsod`)&&l(t),t.querySelectorAll(`[data-bsod]`).forEach(e=>{l(e)})}})})}),t=document.getElementById(`terminal-output`);t&&e.observe(t,{childList:!0,subtree:!0}),document.querySelectorAll(`[data-bsod]`).forEach(e=>{l(e)})}(),function(){let e=new MutationObserver(e=>{e.forEach(e=>{e.addedNodes.forEach(e=>{if(e.nodeType===Node.ELEMENT_NODE){let t=e;t.hasAttribute(`data-melt`)&&ce(t),t.querySelectorAll(`[data-melt]`).forEach(e=>{ce(e)})}})})}),t=document.getElementById(`terminal-output`);t&&e.observe(t,{childList:!0,subtree:!0}),e.observe(document.body,{childList:!0,subtree:!0})}();var ay=new a1(l1,$);$.setScreensaverManager(ay),new i1(()=>ay.recordActivity(),he.ACTIVITY_DEBOUNCE_MS).start(),ay.isEnabled()&&ay.startIdleTimer();async function oy(){if(window.SVGGraphNetwork===void 0){console.warn(`SVGGraphNetwork library not loaded`);return}document.querySelectorAll(`[data-graph]`).forEach(e=>{if(e.hasAttribute(`data-graph-initialized`))return;let t=e,n=t.id||`unknown`;try{let r=e.getAttribute(`data-graph`);if(!r){console.warn(`Graph container ${n} has no data-graph attribute`);return}let i=JSON.parse(r),a=e.getAttribute(`data-graph-theme`);a&&i&&typeof i==`object`&&`config`in i&&(i.config.theme=a),new window.SVGGraphNetwork(t.id||t,i),e.setAttribute(`data-graph-initialized`,`true`)}catch(t){console.error(`Failed to initialize graph ${n}:`,t),e.setAttribute(`data-graph-initialized`,`true`),e.setAttribute(`data-graph-error`,`true`)}});let e=document.querySelectorAll(`[data-graph-src]`);for(let t of e){if(t.hasAttribute(`data-graph-initialized`))continue;let e=t,n=e.id||`unknown`,r=t.getAttribute(`data-graph-src`);if(!r)console.warn(`Graph container ${n} has no data-graph-src attribute`);else try{let n=await fetch(r);if(!n.ok)throw Error(`Failed to fetch ${r}: ${n.statusText}`);let i=await n.json(),a=t.getAttribute(`data-graph-theme`);a&&i&&typeof i==`object`&&`config`in i&&(i.config.theme=a),new window.SVGGraphNetwork(e.id||e,i),t.setAttribute(`data-graph-initialized`,`true`)}catch(e){console.error(`Failed to initialize graph ${n} from ${r}:`,e),t.setAttribute(`data-graph-initialized`,`true`),t.setAttribute(`data-graph-error`,`true`)}}}oy(),window.initializeGraphs=oy;