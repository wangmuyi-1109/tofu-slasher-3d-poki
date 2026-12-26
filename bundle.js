var _r=class{constructor(e=!0){this.userMuted=!e,this.adMuted=!1,this.sdkMuted=!1,this.hiddenMuted=!1,this.ctx=null,this.masterGain=null,this.noiseBuffer=null,this.sizzleNode=null,this.sizzleGain=null,this.disposed=!1}get muted(){return this.userMuted||this.adMuted||this.sdkMuted||this.hiddenMuted}isAudible(){return!this.disposed&&!this.muted}_applyMasterGain(){if(this.masterGain&&this.ctx)try{let e=this.muted?0:.65;this.masterGain.gain.cancelScheduledValues?.(this.ctx.currentTime),this.masterGain.gain.setValueAtTime(e,this.ctx.currentTime)}catch{}this.muted&&this.stopAmbience()}_ensureContext(){if(this.disposed||this.muted)return null;if(!this.ctx){let e=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext)||null;if(!e)return null;try{this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.65,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(this.ctx,1.5)}catch{return this.ctx=null,null}}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}_createNoiseBuffer(e,t){let n=Math.max(1,Math.floor(e.sampleRate*t)),i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return i}unlock(){this._ensureContext()}setMuted(e){this.userMuted=!!e,this._applyMasterGain()}setAdMuted(e){if(this.adMuted=!!e,this._applyMasterGain(),this.adMuted&&this.ctx&&typeof this.ctx.suspend=="function")try{this.ctx.suspend()}catch{}else if(!this.muted&&this.ctx&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function")try{this.ctx.resume().catch(()=>{})}catch{}}setSdkMuted(e){this.sdkMuted=!!e,this._applyMasterGain()}setHiddenMuted(e){this.hiddenMuted=!!e,this._applyMasterGain()}toggleMute(){return this.setMuted(!this.userMuted),this.userMuted}startAmbience(){let e=this._ensureContext();if(!(!e||!this.noiseBuffer||this.sizzleNode))try{let t=e.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;let n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=3400,n.Q.value=1.6;let i=e.createGain();i.gain.value=.025,t.connect(n),n.connect(i),i.connect(this.masterGain),t.start(),this.sizzleNode=t,this.sizzleGain=i}catch{}}stopAmbience(){if(this.sizzleNode){try{this.sizzleNode.stop(),this.sizzleNode.disconnect()}catch{}this.sizzleNode=null,this.sizzleGain=null}}playUnsheathe(e=1){let t=this._ensureContext();if(!t)return;let n=t.currentTime,i=[2450,3680,5120];for(let r=0;r<i.length;r+=1){let a=t.createOscillator(),o=t.createGain();a.type=r===0?"triangle":"sine",a.frequency.setValueAtTime(i[r]*.72,n),a.frequency.exponentialRampToValueAtTime(i[r]*1.18,n+.09),a.frequency.exponentialRampToValueAtTime(i[r]*.96,n+.34),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.075*e/(r+1),n+.015),o.gain.exponentialRampToValueAtTime(1e-4,n+.36),a.connect(o),o.connect(this.masterGain),a.start(n),a.stop(n+.38)}}playWhoosh(e=1){let t=this._ensureContext();if(!t||!this.noiseBuffer)return;let n=t.currentTime,i=t.createBufferSource();i.buffer=this.noiseBuffer;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(520*e,n),r.frequency.exponentialRampToValueAtTime(2200*e,n+.06),r.frequency.exponentialRampToValueAtTime(340*e,n+.18),r.Q.value=2.2;let a=t.createGain();a.gain.setValueAtTime(.001,n),a.gain.linearRampToValueAtTime(.24,n+.035),a.gain.exponentialRampToValueAtTime(.001,n+.2),i.connect(r),r.connect(a),a.connect(this.masterGain),i.start(n),i.stop(n+.22)}playSlice(e=1){let t=this._ensureContext();if(!t)return;let n=t.currentTime,i=Math.max(.5,Math.min(1.8,e)),r=t.createOscillator(),a=t.createGain();r.type="triangle",r.frequency.setValueAtTime(170*i,n),r.frequency.exponentialRampToValueAtTime(48,n+.11),a.gain.setValueAtTime(.38,n),a.gain.exponentialRampToValueAtTime(.001,n+.13),r.connect(a),a.connect(this.masterGain),r.start(n),r.stop(n+.14);let o=t.createOscillator(),l=t.createGain();if(o.type="sine",o.frequency.setValueAtTime(620,n),o.frequency.exponentialRampToValueAtTime(210,n+.09),l.gain.setValueAtTime(.18,n),l.gain.exponentialRampToValueAtTime(.001,n+.1),o.connect(l),l.connect(this.masterGain),o.start(n),o.stop(n+.11),this.noiseBuffer){let c=t.createBufferSource();c.buffer=this.noiseBuffer;let h=t.createBiquadFilter();h.type="highpass",h.frequency.value=1800;let u=t.createGain();u.gain.setValueAtTime(.22,n),u.gain.exponentialRampToValueAtTime(.001,n+.08),c.connect(h),h.connect(u),u.connect(this.masterGain),c.start(n),c.stop(n+.09)}}playIaidoClick(){let e=this._ensureContext();if(!e)return;let t=e.currentTime,n=[1980,3960,5940];for(let i=0;i<n.length;i+=1){let r=e.createOscillator(),a=e.createGain();r.type="square",r.frequency.setValueAtTime(n[i],t),r.frequency.exponentialRampToValueAtTime(n[i]*.92,t+.06),a.gain.setValueAtTime(.08/(i+1),t),a.gain.exponentialRampToValueAtTime(1e-4,t+.09),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.1)}}playGraze(){let e=this._ensureContext();if(!e)return;let t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(1320,t),n.frequency.exponentialRampToValueAtTime(2093,t+.09),i.gain.setValueAtTime(.14,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.16),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.17)}playTaiko(e=0,t=!1){let n=this._ensureContext();if(!n)return;let i=n.currentTime,r=t?115+e*6:84+e*4,a=n.createOscillator(),o=n.createGain();a.type="sine",a.frequency.setValueAtTime(r*1.45,i),a.frequency.exponentialRampToValueAtTime(r*.58,i+.22),o.gain.setValueAtTime(t?.26:.16,i),o.gain.exponentialRampToValueAtTime(.001,i+.28),a.connect(o),o.connect(this.masterGain),a.start(i),a.stop(i+.3)}playDefeatSplash(){let e=this._ensureContext();if(!e)return;let t=e.currentTime,n=e.createOscillator(),i=e.createGain();if(n.type="sine",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(640,t+.11),n.frequency.exponentialRampToValueAtTime(280,t+.25),i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.3),this.noiseBuffer){let r=e.createBufferSource();r.buffer=this.noiseBuffer;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1100,t),a.frequency.exponentialRampToValueAtTime(420,t+.42),a.Q.value=1.2;let o=e.createGain();o.gain.setValueAtTime(.34,t),o.gain.exponentialRampToValueAtTime(.001,t+.45),r.connect(a),a.connect(o),o.connect(this.masterGain),r.start(t),r.stop(t+.48)}}playVictoryKO(){let e=this._ensureContext();if(!e)return;let t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(440,t),n.frequency.exponentialRampToValueAtTime(125,t+.14),i.gain.setValueAtTime(.42,t),i.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.18);let r=[164.8,247.2,329.6,466.2,659.3];for(let a=0;a<r.length;a+=1){let o=e.createOscillator(),l=e.createGain();o.type=a%2===0?"sine":"triangle",o.frequency.setValueAtTime(r[a],t+.08),o.frequency.exponentialRampToValueAtTime(r[a]*.985,t+1.45),l.gain.setValueAtTime(1e-4,t+.08),l.gain.linearRampToValueAtTime(.16/(a+1),t+.13),l.gain.exponentialRampToValueAtTime(1e-4,t+1.5),o.connect(l),l.connect(this.masterGain),o.start(t+.08),o.stop(t+1.55)}}dispose(){if(this.disposed=!0,this.stopAmbience(),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null,this.masterGain=null,this.noiseBuffer=null}};var pc={en:{langLabel:"EN",subtitle:"TOFU SLASHER 3D",start:"START",leaderboard:"LEADERBOARD",practice:"PRACTICE",modes:{normal:{name:"CHEF",diff:"NORMAL",line1:"Advance 300 cm down the board.",line2:"Ram his forehead with your tofu corner."},hard:{name:"IAIDO",diff:"HARD",line1:"Lingering cuts stay on the board.",line2:"They detonate together on the sheath-click."},extreme:{name:"3-BLADE",diff:"VERY HARD",line1:"Three blades strike at once.",line2:"Thread the narrow gaps between them."}},best:"BEST",cleared:"CLEARED",cmLeft:s=>`${s} cm left`,fromChef:s=>`${s} cm from the Chef`,graze:"GRAZE +150",practiceBadge:"PRACTICE",practiceTitle:"PRACTICE STAGE JUMP",practiceNote:"Jump to any 50 cm phase. Does not overwrite Leaderboard PB.",leaderboardTitle:"LEADERBOARD",loading:"Loading...",close:"CLOSE",victoryTitle:"You knocked out the Chef!",victorySub:"Direct hit with your tofu corner.",defeatTitle:"You became a delicious bowl of Miso Soup.",tofuLeft:"TOFU",score:"SCORE",playAgain:"PLAY AGAIN",reviveAd:"\u25B6 REVIVE 50%",doubleScoreAd:"\u25B6 2\xD7 SCORE",doubleClaimed:"2\xD7 SCORE CLAIMED",shareCard:"SAVE CARD",home:"TITLE"},zh:{langLabel:"\u4E2D\u6587",subtitle:"",start:"\u5F00\u59CB",leaderboard:"\u6392\u884C\u699C",practice:"\u9636\u6BB5\u7EC3\u4E60",modes:{normal:{name:"\u4E3B\u53A8",diff:"\u666E\u901A",line1:"\u7A7F\u8FC7 300 cm \u7827\u677F\uFF0C\u8EB2\u5F00\u53A8\u5E08\u7684\u5200\u950B\u3002",line2:"\u7528\u8C46\u8150\u89D2\uFF0C\u649E\u4ED6\u7684\u8111\u95E8\u3002"},hard:{name:"\u62D4\u5200",diff:"\u56F0\u96BE",line1:"\u65A9\u51FB\u7EBF\u4F1A\u6EDE\u7559\u5728\u7A7A\u4E2D\u4E0E\u7827\u677F\u4E0A\u3002",line2:"\u542C\u89C1\u53CE\u5200\u58F0\u7684\u77AC\u95F4\u540C\u65F6\u5F15\u7206\u3002"},extreme:{name:"\u4E09\u5203",diff:"\u6781\u96BE",line1:"\u4E09\u628A\u5200\u540C\u65F6\u6325\u51FA\u5BC6\u96C6\u65A9\u51FB\u3002",line2:"\u94BB\u8FDB\u4E09\u5203\u4E4B\u95F4\u7684\u7A84\u7F1D\u6C42\u751F\u3002"}},best:"\u6700\u4F73",cleared:"\u5DF2\u901A\u5173",cmLeft:s=>`\u8FD8\u6709 ${s} cm`,fromChef:s=>`\u79BB\u53A8\u5E08\u8FD8\u6709 ${s}cm`,graze:"\u64E6\u5200 +150",practiceBadge:"\u7EC3\u4E60\u6A21\u5F0F",practiceTitle:"\u9636\u6BB5\u76F4\u8FBE\u7EC3\u4E60",practiceNote:"\u76F4\u8FBE\u4EFB\u610F 50 cm \u9636\u6BB5\uFF0C\u4E0D\u8986\u76D6\u6392\u884C\u699C\u6700\u9AD8\u5206\u3002",leaderboardTitle:"\u6392\u884C\u699C",loading:"\u52A0\u8F7D\u4E2D\u2026",close:"\u5173\u95ED",victoryTitle:"\u7528\u8C46\u8150\u89D2\u51FB\u5012\u4E86\u4E3B\u53A8\uFF01",victorySub:"\u4E00\u8BB0\u7CBE\u51C6\u7684\u8C46\u8150\u89D2\u5934\u69CC\uFF01",defeatTitle:"\u5316\u4F5C\u4E86\u4E00\u7897\u7F8E\u5473\u7684\u5473\u564C\u6C64\u3002",tofuLeft:"\u5269\u4F59\u8C46\u8150",score:"\u5F97\u5206",playAgain:"\u518D\u6765\u4E00\u5C40",reviveAd:"\u25B6 \u590D\u6D3B 50%",doubleScoreAd:"\u25B6 2\xD7 \u5F97\u5206",doubleClaimed:"\u5DF2\u9886\u53D6 2\xD7 \u5F97\u5206",shareCard:"\u4FDD\u5B58\u6218\u7EE9\u5361",home:"\u8FD4\u56DE\u6807\u9898"},ja:{langLabel:"\u65E5\u672C\u8A9E",subtitle:"",start:"\u958B\u59CB",leaderboard:"\u30E9\u30F3\u30AD\u30F3\u30B0",practice:"\u7DF4\u7FD2",modes:{normal:{name:"\u677F\u524D",diff:"\u666E\u901A",line1:"300 cm \u306E\u307E\u306A\u677F\u3092\u7A81\u304D\u9032\u3081\u3002",line2:"\u8C46\u8150\u306E\u89D2\u3067\u3001\u3042\u3044\u3064\u306E\u984D\u3092\u3076\u3064\u3051\u308D\u3002"},hard:{name:"\u629C\u5200",diff:"\u56F0\u96E3",line1:"\u6B8B\u308B\u65AC\u6483\u7DDA\u304C\u307E\u306A\u677F\u306B\u523B\u307E\u308C\u308B\u3002",line2:"\u53CE\u5200\u306E\u97F3\u3068\u3068\u3082\u306B\u4E00\u6589\u306B\u70B8\u88C2\u3059\u308B\u3002"},extreme:{name:"\u4E09\u5203",diff:"\u6975\u96E3",line1:"\u4E09\u672C\u306E\u5203\u304C\u540C\u6642\u306B\u8972\u3044\u304B\u304B\u308B\u3002",line2:"\u4E09\u5203\u306E\u308F\u305A\u304B\u306A\u9699\u9593\u3092\u304F\u3050\u308A\u629C\u3051\u308D\u3002"}},best:"\u30D9\u30B9\u30C8",cleared:"\u30AF\u30EA\u30A2",cmLeft:s=>`\u6B8B\u308A ${s} cm`,fromChef:s=>`\u6599\u7406\u9577\u307E\u3067\u3042\u3068 ${s}cm`,graze:"\u304B\u3059\u308A +150",practiceBadge:"\u7DF4\u7FD2",practiceTitle:"\u30B9\u30C6\u30FC\u30B8\u7DF4\u7FD2",practiceNote:"\u4EFB\u610F\u306E 50 cm \u5730\u70B9\u304B\u3089\u958B\u59CB\uFF08\u8A18\u9332\u306F\u4FDD\u5B58\u3055\u308C\u307E\u305B\u3093\uFF09\u3002",leaderboardTitle:"\u30E9\u30F3\u30AD\u30F3\u30B0",loading:"\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",close:"\u9589\u3058\u308B",victoryTitle:"\u6599\u7406\u9577\u3092\u30CE\u30C3\u30AF\u30A2\u30A6\u30C8\uFF01",victorySub:"\u8C46\u8150\u306E\u89D2\u304C\u984D\u306B\u30AF\u30EA\u30FC\u30F3\u30D2\u30C3\u30C8\uFF01",defeatTitle:"\u7F8E\u5473\u3057\u3044\u5473\u564C\u6C41\u306B\u306A\u308A\u307E\u3057\u305F\u3002",tofuLeft:"\u6B8B\u308A\u8C46\u8150",score:"\u30B9\u30B3\u30A2",playAgain:"\u3082\u3046\u4E00\u5EA6",reviveAd:"\u25B6 50%\u3067\u5FA9\u6D3B",doubleScoreAd:"\u25B6 \u30B9\u30B3\u30A2 2\xD7",doubleClaimed:"\u30B9\u30B3\u30A2 2\xD7 \u7372\u5F97\u6E08",shareCard:"\u8A18\u9332\u4FDD\u5B58",home:"\u30BF\u30A4\u30C8\u30EB"}},on='"Hiragino Mincho ProN", "Songti SC", "Yu Mincho", Georgia, serif',Es='"DIN Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif',mt='"Hiragino Sans", "PingFang SC", "Helvetica Neue", Arial, sans-serif';function gt(s,e,t,n,i){s.save(),s.shadowColor="rgba(0, 0, 0, 0.72)",s.shadowBlur=8,s.shadowOffsetX=0,s.shadowOffsetY=2,i?s.fillText(e,t,n,i):s.fillText(e,t,n),s.restore()}function mc(s,e,t,n,i=18){s.save(),s.translate(e,t),s.strokeStyle=n?"rgba(255, 110, 96, 0.92)":"rgba(245, 242, 236, 0.92)",s.fillStyle=n?"rgba(255, 110, 96, 0.92)":"rgba(245, 242, 236, 0.92)",s.lineWidth=1.8,s.lineCap="round",s.lineJoin="round";let r=i*.5;s.beginPath(),s.moveTo(-r*.8,-r*.32),s.lineTo(-r*.35,-r*.32),s.lineTo(r*.15,-r*.75),s.lineTo(r*.15,r*.75),s.lineTo(-r*.35,r*.32),s.lineTo(-r*.8,r*.32),s.closePath(),s.fill(),n?(s.beginPath(),s.moveTo(r*.42,-r*.35),s.lineTo(r*.95,r*.35),s.moveTo(r*.95,-r*.35),s.lineTo(r*.42,r*.35),s.stroke()):(s.beginPath(),s.arc(r*.25,0,r*.42,-.7,.7),s.stroke(),s.beginPath(),s.arc(r*.25,0,r*.75,-.75,.75),s.stroke()),s.restore()}var yr=class{constructor(e,t,n=1280,i=720,r=1){this.canvas=e,this.ctx=t,this.vw=n,this.vh=i,this.dpr=r,this.buttons=[],this.resize(n,i,r)}resize(e,t,n=1){this.vw=Math.max(320,Number(e)||1280),this.vh=Math.max(400,Number(t)||720),this.dpr=Math.min(2,Math.max(1,Number(n)||1)),this.canvas&&(this.canvas.width=Math.round(this.vw*this.dpr),this.canvas.height=Math.round(this.vh*this.dpr)),this.ctx&&typeof this.ctx.setTransform=="function"&&this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0)}_addBtn(e,t,n,i,r,a=null){this.buttons.push({id:e,x:t,y:n,w:i,h:r,payload:a})}hitTest(e,t){for(let n=this.buttons.length-1;n>=0;n-=1){let i=this.buttons[n];if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i}return null}render(e){let t=this.ctx;if(!t)return;typeof t.setTransform=="function"&&t.setTransform(this.dpr,0,0,this.dpr,0,0),this.buttons=[];let n=this.vw,i=this.vh;t.clearRect(0,0,n,i),e.flashAlpha>.01&&(t.fillStyle=e.state==="victory"?`rgba(255, 245, 225, ${e.flashAlpha})`:`rgba(255, 235, 230, ${e.flashAlpha*.65})`,t.fillRect(0,0,n,i));let r=pc[e.language]||pc.en;e.state==="title"?this._renderTitle(t,e,r,n,i):e.state==="playing"?this._renderPlaying(t,e,r,n,i):(e.state==="victory"||e.state==="defeat")&&this._renderResult(t,e,r,n,i),e.modal==="practice"?this._renderPracticeModal(t,e,r,n,i):e.modal==="leaderboard"&&this._renderLeaderboardModal(t,e,r,n,i)}_drawMinimalTopRight(e,t,n,i,r=!0){let a=i<520?16:24,o=36,l=34,c=i-a-o,h=a;if(mc(e,c+o/2,h+l/2,t.muted,18),this._addBtn("mute",c,h,o,l),r){let d=c-10-54;e.strokeStyle="rgba(234, 231, 223, 0.42)",e.lineWidth=1,e.strokeRect(d,h+3,54,l-6),e.fillStyle="#EAE7DF",e.font=`600 12px ${mt}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n.langLabel,d+54/2,h+l/2),this._addBtn("lang",d,h,54,l)}}_renderTitle(e,t,n,i,r){let o=i/Math.max(1,r)>=1.15;this._drawMinimalTopRight(e,t,n,i,!0);let l=o?38:22,c=o?36:26,h=o?Math.min(76,Math.round(r*.105)):Math.min(58,Math.round(i*.145));e.textAlign="left",e.textBaseline="top",e.fillStyle="#F5F2EC",e.font=`700 ${h}px ${on}`,gt(e,"\u65AC\u6483",l,c),gt(e,"\u8C46\u8150",l,c+h*1.04),n.subtitle&&(e.fillStyle="rgba(234, 231, 223, 0.74)",e.font=`600 ${o?13:11}px ${mt}`,gt(e,n.subtitle,l+4,c+h*2.15));let u=["normal","hard","extreme"],d=n.modes[t.difficulty]||n.modes.normal,f=t.savedState.modes[t.difficulty]||{bestCm:0,bestPct:0,cleared:!1},g=f.cleared?`${n.cleared}  \xB7  ${f.bestPct.toFixed(1)}%`:`${n.best}  ${f.bestCm} cm`;if(o){let _=Math.min(300,Math.max(250,Math.round(i*.25))),m=i-_-34,p=e.createLinearGradient(m-50,0,i,0);p.addColorStop(0,"rgba(12, 11, 10, 0)"),p.addColorStop(.35,"rgba(12, 11, 10, 0.45)"),p.addColorStop(1,"rgba(12, 11, 10, 0.68)"),e.fillStyle=p,e.fillRect(m-50,0,_+84,r);let b=Math.max(78,Math.round((r-310)*.54)),v=6,w=(_-v*2)/3,T=54;for(let U=0;U<u.length;U+=1){let k=u[U],q=t.difficulty===k,H=m+U*(w+v);e.fillStyle=q?"#EAE7DF":"rgba(18, 16, 14, 0.52)",e.fillRect(H,b,w,T),e.strokeStyle=q?"#EAE7DF":"rgba(234, 231, 223, 0.36)",e.lineWidth=1,e.strokeRect(H,b,w,T),e.textAlign="center",e.textBaseline="middle",e.fillStyle=q?"#181614":"#EAE7DF",e.font=`700 15px ${on}`,e.fillText(n.modes[k].name,H+w/2,b+20,w-8),e.fillStyle=q?"rgba(24, 22, 20, 0.68)":"rgba(234, 231, 223, 0.62)",e.font=`600 10px ${mt}`,e.fillText(n.modes[k].diff,H+w/2,b+39,w-8),this._addBtn("mode",H,b,w,T,k)}let P=b+T+22;e.textAlign="left",e.textBaseline="top",e.fillStyle="rgba(245, 242, 236, 0.90)",e.font=`500 13px ${mt}`,gt(e,d.line1,m,P,_),gt(e,d.line2,m,P+20,_),e.fillStyle="rgba(234, 231, 223, 0.66)",e.font=`600 12px ${mt}`,gt(e,g,m,P+48,_);let I=P+82,x=52;e.fillStyle="#EAE7DF",e.fillRect(m,I,_,x),e.fillStyle="#181614",e.font=`700 20px ${on}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n.start,m+_/2,I+x/2+1),this._addBtn("start",m,I,_,x);let y=I+x+18,A=34,L=_/2;e.font=`600 13px ${mt}`,e.fillStyle="rgba(234, 231, 223, 0.82)",e.textAlign="center",e.textBaseline="middle",gt(e,n.leaderboard,m+L*.5,y+A/2,L-8),gt(e,n.practice,m+L*1.5,y+A/2,L-8),e.fillStyle="rgba(234, 231, 223, 0.30)",e.fillRect(m+L,y+9,1,16),this._addBtn("leaderboard",m,y,L,A),this._addBtn("practice",m+L,y,L,A)}else{let m=i-40,p=e.createLinearGradient(0,r-300,0,r);p.addColorStop(0,"rgba(12, 11, 10, 0)"),p.addColorStop(.35,"rgba(12, 11, 10, 0.52)"),p.addColorStop(1,"rgba(10, 9, 8, 0.82)"),e.fillStyle=p,e.fillRect(0,r-300,i,300);let M=34,b=r-16-M,v=50,w=b-12-v,P=w-10-42,I=52,x=P-12-I,y=8,A=(m-y*2)/3;for(let U=0;U<u.length;U+=1){let k=u[U],q=t.difficulty===k,H=20+U*(A+y);e.fillStyle=q?"#EAE7DF":"rgba(18, 16, 14, 0.54)",e.fillRect(H,x,A,I),e.strokeStyle=q?"#EAE7DF":"rgba(234, 231, 223, 0.36)",e.lineWidth=1,e.strokeRect(H,x,A,I),e.textAlign="center",e.textBaseline="middle",e.fillStyle=q?"#181614":"#EAE7DF",e.font=`700 14px ${on}`,e.fillText(n.modes[k].name,H+A/2,x+19,A-8),e.fillStyle=q?"rgba(24, 22, 20, 0.68)":"rgba(234, 231, 223, 0.62)",e.font=`600 10px ${mt}`,e.fillText(n.modes[k].diff,H+A/2,x+37,A-8),this._addBtn("mode",H,x,A,I,k)}e.textAlign="center",e.textBaseline="top",e.fillStyle="rgba(245, 242, 236, 0.90)",e.font=`500 12px ${mt}`,gt(e,`${d.line2}`,i/2,P+2,m),e.fillStyle="rgba(234, 231, 223, 0.68)",e.font=`600 11px ${mt}`,gt(e,g,i/2,P+22,m),e.fillStyle="#EAE7DF",e.fillRect(20,w,m,v),e.fillStyle="#181614",e.font=`700 19px ${on}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n.start,i/2,w+v/2+1),this._addBtn("start",20,w,m,v);let L=m/2;e.font=`600 13px ${mt}`,e.fillStyle="rgba(234, 231, 223, 0.85)",gt(e,n.leaderboard,20+L*.5,b+M/2,L-8),gt(e,n.practice,20+L*1.5,b+M/2,L-8),e.fillStyle="rgba(234, 231, 223, 0.30)",e.fillRect(20+L,b+9,1,16),this._addBtn("leaderboard",20,b,L,M),this._addBtn("practice",20+L,b,L,M)}}_renderPlaying(e,t,n,i,r){let a=i<520,o=a?16:28,l=a?14:18,c=t.remainingPct,h=t.sliceAlertTimer>0?"#FF4D3A":c<18?"#FF6B5A":"#FFFFFF";e.textAlign="left",e.textBaseline="top",e.fillStyle=h,e.font=`700 ${a?38:48}px ${Es}`,gt(e,`${c.toFixed(1)}%`,o,l),t.isPractice&&(e.fillStyle="rgba(234, 231, 223, 0.72)",e.font=`600 11px ${mt}`,gt(e,n.practiceBadge,o+2,l+(a?42:52)));let u=32,d=26,f=i-o-u,g=l-2;mc(e,f+u/2,g+d/2,t.muted,16),this._addBtn("mute",f,g,u,d),e.textAlign="right",e.textBaseline="top",e.fillStyle="#FFFFFF",e.font=`600 ${a?16:19}px ${mt}`,gt(e,n.cmLeft(Math.ceil(t.distanceRemaining)),i-o,l+26);let _=l+(a?54:60),m=i-o*2,p=Math.max(0,Math.min(1,t.distanceTraveled/300));e.fillStyle="rgba(255, 255, 255, 0.28)",e.fillRect(o,_,m,2),e.fillStyle="#FFFFFF",e.fillRect(o,_,m*p,2);for(let M=1;M<=5;M+=1){let b=o+m*M/6;e.fillStyle="rgba(255, 255, 255, 0.75)",e.fillRect(b-.5,_-6,1.5,6)}if(t.phaseBanner){let M=t.phaseBanner,b=Math.min(1,M.timer*1.6,(M.maxTimer-M.timer)*4+.12),v=t.language==="zh"?M.zhText:t.language==="ja"?M.jaText:M.enText;e.save(),e.globalAlpha=Math.max(0,Math.min(1,b)),e.textAlign="center",e.textBaseline="top",e.fillStyle="#FFFFFF",e.font=`600 ${a?18:24}px ${on}`,gt(e,v,i/2,_+26,i-40),e.restore()}t.grazeBannerTimer>0&&(e.save(),e.globalAlpha=Math.min(1,t.grazeBannerTimer*2),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#FFE4A0",e.font=`700 ${a?16:20}px ${Es}`,gt(e,n.graze,i/2,r*.3-(.8-t.grazeBannerTimer)*28),e.restore())}_renderResult(e,t,n,i,r){let a=t.state==="victory",o=i>=r*1.1,l=i/2,c=Math.min(i-36,o?420:340),h=e.createLinearGradient(0,r*.45,0,r);h.addColorStop(0,"rgba(10, 9, 8, 0)"),h.addColorStop(.5,"rgba(10, 9, 8, 0.58)"),h.addColorStop(1,"rgba(10, 9, 8, 0.88)"),e.fillStyle=h,e.fillRect(0,r*.45,i,r*.55),this._drawMinimalTopRight(e,t,n,i,!0);let u=o?56:74;e.textAlign="center",e.textBaseline="top",e.fillStyle="#F5F2EC",e.font=`600 ${o?26:20}px ${on}`,gt(e,a?n.victoryTitle:n.defeatTitle,l,u,i-40);let d=a?`${t.remainingPct.toFixed(1)}%`:`${Math.round(t.distanceTraveled)} cm`;e.fillStyle="#FFFFFF",e.font=`700 ${o?62:52}px ${Es}`,gt(e,d,l,u+(o?38:34));let f=a?`${n.score} ${Math.round(t.score)}`:`${n.fromChef(Math.ceil(t.distanceRemaining))}  \xB7  ${n.score} ${Math.round(t.score)}`;e.fillStyle="rgba(234, 231, 223, 0.80)",e.font=`500 ${o?14:13}px ${mt}`,gt(e,f,l,u+(o?106:92),i-40);let g=t.canRevive(),_=t.canDoubleScore(),m=34,p=r-18-m,M=50,b=p-14-M,v=b;if(g||_){let y=v-10-42;if(v=y,g&&_){let L=(c-10)/2,U=l-c/2,k=U+L+10;e.fillStyle="rgba(24, 22, 20, 0.72)",e.fillRect(U,y,L,42),e.strokeStyle="rgba(130, 224, 170, 0.85)",e.lineWidth=1.2,e.strokeRect(U,y,L,42),e.fillStyle="#A8F0C4",e.font=`700 13px ${mt}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n.reviveAd,U+L/2,y+42/2,L-10),this._addBtn("revive_ad",U,y,L,42),e.fillStyle="rgba(24, 22, 20, 0.72)",e.fillRect(k,y,L,42),e.strokeStyle="rgba(244, 205, 126, 0.85)",e.lineWidth=1.2,e.strokeRect(k,y,L,42),e.fillStyle="#F6D992",e.fillText(n.doubleScoreAd,k+L/2,y+42/2,L-10),this._addBtn("double_score_ad",k,y,L,42)}else{let A=g,L=l-c/2;e.fillStyle="rgba(24, 22, 20, 0.72)",e.fillRect(L,y,c,42),e.strokeStyle=A?"rgba(130, 224, 170, 0.85)":"rgba(244, 205, 126, 0.85)",e.lineWidth=1.2,e.strokeRect(L,y,c,42),e.fillStyle=A?"#A8F0C4":"#F6D992",e.font=`700 14px ${mt}`,e.textAlign="center",e.textBaseline="middle",e.fillText(A?n.reviveAd:n.doubleScoreAd,l,y+42/2,c-16),this._addBtn(A?"revive_ad":"double_score_ad",L,y,c,42)}}else t.doubleScoreClaimed&&(e.textAlign="center",e.textBaseline="middle",e.fillStyle="#A8F0C4",e.font=`600 12px ${mt}`,gt(e,n.doubleClaimed,l,v-14));let w=l-c/2;e.fillStyle="#EAE7DF",e.fillRect(w,b,c,M),e.fillStyle="#181614",e.font=`700 19px ${on}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n.playAgain,l,b+M/2+1),this._addBtn("play_again",w,b,c,M);let T=c/3,P=l-c/2,I=[{id:"share",label:n.shareCard},{id:"leaderboard",label:n.leaderboard},{id:"home",label:n.home}];e.font=`600 12px ${mt}`,e.fillStyle="rgba(234, 231, 223, 0.82)";for(let x=0;x<I.length;x+=1){let y=P+x*T;gt(e,I[x].label,y+T/2,p+m/2,T-8),x>0&&(e.fillStyle="rgba(234, 231, 223, 0.28)",e.fillRect(y,p+9,1,16),e.fillStyle="rgba(234, 231, 223, 0.82)"),this._addBtn(I[x].id,y,p,T,m)}}_renderPracticeModal(e,t,n,i,r){e.fillStyle="rgba(10, 9, 8, 0.82)",e.fillRect(0,0,i,r);let a=Math.min(i-32,460),o=Math.min(r-48,480),l=(i-a)/2,c=(r-o)/2;e.fillStyle="#161412",e.fillRect(l,c,a,o),e.strokeStyle="rgba(234, 231, 223, 0.35)",e.lineWidth=1,e.strokeRect(l,c,a,o),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#F5F2EC",e.font=`700 20px ${on}`,e.fillText(n.practiceTitle,i/2,c+34,a-32),e.fillStyle="rgba(234, 231, 223, 0.65)",e.font=`500 12px ${mt}`,e.fillText(n.practiceNote,i/2,c+60,a-32);let h=[50,100,150,200,250],u=t.language==="zh"?["50 cm \xB7 \u65A9\u51FB\u53D8\u5FEB\u4E86","100 cm \xB7 \u53CC\u5200\u4E0E\u68CB\u76D8\u683C\u65A9\u51FB","150 cm \xB7 \u770B\u4E0D\u89C1\u7684\u65A9\u51FB","200 cm \xB7 \u8FD8\u8981\u66F4\u5FEB","250 cm \xB7 \u8FDE\u53A8\u623F\u4E00\u8D77\u5207\u788E"]:t.language==="ja"?["50 cm \xB7 \u65AC\u6483\u304C\u901F\u304F\u306A\u3063\u3066\u304D\u305F","100 cm \xB7 \u4E8C\u672C\u5305\u4E01\u3068\u8CFD\u306E\u76EE\u65AC\u6483","150 cm \xB7 \u898B\u3048\u306A\u3044\u65AC\u6483","200 cm \xB7 \u3082\u3063\u3068\u901F\u304F","250 cm \xB7 \u53A8\u623F\u3054\u3068\u5207\u308A\u523B\u3080"]:["50 cm \xB7 Faster Slashes","100 cm \xB7 Dual Knives & Dice Cage","150 cm \xB7 Invisible Slashes","200 cm \xB7 Even Faster","250 cm \xB7 Kitchen Shredder"],d=c+86,f=42,g=c+o-f-18,m=(g-d-14)/h.length,p=Math.max(34,m-8);for(let v=0;v<h.length;v+=1){let w=l+22,T=d+v*m,P=a-44;e.fillStyle="rgba(255, 255, 255, 0.05)",e.fillRect(w,T,P,p),e.strokeStyle="rgba(234, 231, 223, 0.28)",e.lineWidth=1,e.strokeRect(w,T,P,p),e.fillStyle="#F5F2EC",e.font=`600 15px ${on}`,e.fillText(u[v],i/2,T+p/2+1,P-16),this._addBtn("practice_jump",w,T,P,p,h[v])}let M=160,b=(i-M)/2;e.fillStyle="#EAE7DF",e.fillRect(b,g,M,f),e.fillStyle="#181614",e.font=`700 14px ${mt}`,e.fillText(n.close,i/2,g+f/2+1),this._addBtn("close_modal",b,g,M,f)}_renderLeaderboardModal(e,t,n,i,r){e.fillStyle="rgba(10, 9, 8, 0.82)",e.fillRect(0,0,i,r);let a=Math.min(i-32,460),o=Math.min(r-48,520),l=(i-a)/2,c=(r-o)/2;e.fillStyle="#161412",e.fillRect(l,c,a,o),e.strokeStyle="rgba(234, 231, 223, 0.35)",e.lineWidth=1,e.strokeRect(l,c,a,o),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#F5F2EC",e.font=`700 20px ${on}`,e.fillText(n.leaderboardTitle,i/2,c+34,a-32);let h=42,u=c+o-h-18,d=t.leaderboardEntries||[];if(t.leaderboardLoading&&d.length===0)e.fillStyle="rgba(234, 231, 223, 0.70)",e.font=`500 15px ${mt}`,e.fillText(n.loading,i/2,c+o*.45);else{let _=d.slice(0,8),m=c+68,p=u-m-12,M=Math.min(48,p/Math.max(1,_.length)),b=Math.max(30,M-6);for(let v=0;v<_.length;v+=1){let w=_[v],T=m+v*M;e.fillStyle=w.username==="YOU"?"rgba(234, 231, 223, 0.14)":"rgba(255, 255, 255, 0.04)",e.fillRect(l+20,T,a-40,b),e.textAlign="left",e.fillStyle=v<3?"#EAE7DF":"rgba(234, 231, 223, 0.65)",e.font=`700 15px ${Es}`,e.fillText(`#${w.rank||v+1}`,l+32,T+b/2+1),e.fillStyle="#F5F2EC",e.font=`600 14px ${mt}`,e.fillText(String(w.username||"PLAYER").slice(0,14),l+78,T+b/2+1),e.textAlign="right",e.fillStyle="#EAE7DF",e.font=`700 15px ${Es}`,e.fillText(`${Math.round(w.score||0)}`,l+a-32,T+b/2+1)}}let f=160,g=(i-f)/2;e.fillStyle="#EAE7DF",e.fillRect(g,u,f,h),e.fillStyle="#181614",e.font=`700 14px ${mt}`,e.textAlign="center",e.fillText(n.close,i/2,u+h/2+1),this._addBtn("close_modal",g,u,f,h)}};function Tu(s){try{if(typeof localStorage<"u")return localStorage.getItem(s)}catch{}return null}function wu(s,e){try{typeof localStorage<"u"&&localStorage.setItem(s,e)}catch{}}var xr=class{constructor(e={}){let t=e.win||(typeof window<"u"?window:{});this.win=t,this.nowFn=typeof e.nowFn=="function"?e.nowFn:()=>Date.now(),this.midgameCooldownMs=Number.isFinite(e.midgameCooldownMs)?Math.max(0,e.midgameCooldownMs):75e3,this.target=this._resolveTarget(e.target),this.initialized=!1,this.loadingStartedSent=!1,this.loadingFinishedSent=!1,this.isGameplayActive=!1,this.adActive=!1,this.sdkMuted=!1,this.adblockDetected=!1,this.lastMidgameTs=0,this._ysdk=null,this._muteListeners=new Set,this._cgSettingsListener=null,this._disposed=!1}_resolveTarget(e){let t=e||this.win&&this.win.__PORTAL_TARGET__;return t==="poki"||t==="crazygames"||t==="yandex"||t==="itch"||t==="standalone"?t==="standalone"?"itch":t:this.win&&this.win.CrazyGames&&this.win.CrazyGames.SDK?"crazygames":this.win&&this.win.PokiSDK?"poki":this.win&&this.win.YaGames?"yandex":"itch"}_getCrazySDK(){if(this.target!=="crazygames")return null;let e=this.win&&this.win.CrazyGames;return e&&e.SDK?e.SDK:null}_getPokiSDK(){return this.target!=="poki"?null:this.win&&this.win.PokiSDK?this.win.PokiSDK:null}_getYaGames(){return this.target!=="yandex"?null:this.win&&this.win.YaGames?this.win.YaGames:null}supportsRewardedAds(){return this.target==="poki"||this.target==="crazygames"||this.target==="yandex"}onMuteSettingChange(e){return typeof e=="function"&&this._muteListeners.add(e),()=>this._muteListeners.delete(e)}_emitMuteChange(e){let t=!!e;this.sdkMuted=t;for(let n of this._muteListeners)try{n(t)}catch{}}async init(){if(this.initialized)return{ok:!0,target:this.target,adblock:this.adblockDetected};if(this.target==="crazygames"){let e=this._getCrazySDK();if(e)try{if(typeof e.init=="function"&&await e.init(),e.game&&e.game.settings&&typeof e.game.settings.muteAudio=="boolean"&&this._emitMuteChange(e.game.settings.muteAudio),e.game&&typeof e.game.addSettingsChangeListener=="function"&&(this._cgSettingsListener=t=>{t&&typeof t.muteAudio=="boolean"&&this._emitMuteChange(t.muteAudio)},e.game.addSettingsChangeListener(this._cgSettingsListener)),e.ad&&typeof e.ad.hasAdblock=="function")try{this.adblockDetected=!!await e.ad.hasAdblock()}catch{this.adblockDetected=!1}}catch{this.adblockDetected=!0}}else if(this.target==="poki"){let e=this._getPokiSDK();if(e&&typeof e.init=="function")try{await e.init(),this.adblockDetected=!1}catch{this.adblockDetected=!0}}else if(this.target==="yandex"){let e=this._getYaGames();if(e&&typeof e.init=="function")try{this._ysdk=await e.init(),this.adblockDetected=!1}catch{this._ysdk=null,this.adblockDetected=!0}}return this.initialized=!0,{ok:!0,target:this.target,adblock:this.adblockDetected}}gameLoadingStart(){if(!this.loadingStartedSent&&(this.loadingStartedSent=!0,this.target==="crazygames")){let e=this._getCrazySDK();try{e?.game?.loadingStart?.()}catch{}}}gameLoadingFinished(){if(!this.loadingFinishedSent){if(this.loadingFinishedSent=!0,this.target==="poki"){let e=this._getPokiSDK();try{e?.gameLoadingFinished?.()}catch{}}else if(this.target==="crazygames"){let e=this._getCrazySDK();try{e?.game?.loadingStop?.()}catch{}}else if(this.target==="yandex")try{this._ysdk?.features?.LoadingAPI?.ready?.()}catch{}}}gameplayStart(){if(!(this.isGameplayActive||this.adActive)){if(this.isGameplayActive=!0,this.target==="poki"){let e=this._getPokiSDK();try{e?.gameplayStart?.()}catch{}}else if(this.target==="crazygames"){let e=this._getCrazySDK();try{e?.game?.gameplayStart?.()}catch{}}else if(this.target==="yandex")try{this._ysdk?.features?.GameplayAPI?.start?.()}catch{}}}gameplayStop(){if(this.isGameplayActive){if(this.isGameplayActive=!1,this.target==="poki"){let e=this._getPokiSDK();try{e?.gameplayStop?.()}catch{}}else if(this.target==="crazygames"){let e=this._getCrazySDK();try{e?.game?.gameplayStop?.()}catch{}}else if(this.target==="yandex")try{this._ysdk?.features?.GameplayAPI?.stop?.()}catch{}}}happytime(){if(this.target==="crazygames"){let e=this._getCrazySDK();try{e?.game?.happytime?.()}catch{}}}canRequestMidgame(){if(this.adActive||this.target==="itch")return!1;let e=this.nowFn();return!(this.lastMidgameTs>0&&e-this.lastMidgameTs<this.midgameCooldownMs)}async requestMidgameAd(e={}){if(this.adActive)return{shown:!1,skipped:!0,reason:"busy"};if(this.target==="itch")return{shown:!1,skipped:!0,reason:"itch"};let t=this.nowFn();if(this.lastMidgameTs>0&&t-this.lastMidgameTs<this.midgameCooldownMs)return{shown:!1,skipped:!0,reason:"cooldown"};let n=typeof e.onPauseAndMute=="function"?e.onPauseAndMute:()=>{},i=typeof e.onResumeAndUnmute=="function"?e.onResumeAndUnmute:()=>{};this.gameplayStop(),this.adActive=!0;let r=!1,a=()=>{r||(r=!0,n())},o=()=>{this.adActive=!1,r&&(r=!1,i())};if(this.target==="poki"){let l=this._getPokiSDK();if(!l||typeof l.commercialBreak!="function")return o(),{shown:!1,skipped:!0,reason:"no_sdk"};try{return await l.commercialBreak(()=>{a()}),this.lastMidgameTs=this.nowFn(),o(),{shown:!0,skipped:!1}}catch(c){return this.lastMidgameTs=this.nowFn(),o(),{shown:!1,skipped:!1,error:c}}}if(this.target==="crazygames"){let l=this._getCrazySDK();return!l||!l.ad||typeof l.ad.requestAd!="function"?(o(),{shown:!1,skipped:!0,reason:"no_sdk"}):new Promise(c=>{let h=!1,u=d=>{h||(h=!0,this.lastMidgameTs=this.nowFn(),o(),c(d))};try{l.ad.requestAd("midgame",{adStarted:()=>{a()},adFinished:()=>{u({shown:!0,skipped:!1})},adError:d=>{u({shown:!1,skipped:!1,error:d||"ad_error"})}})}catch(d){u({shown:!1,skipped:!1,error:d})}})}if(this.target==="yandex"){let l=this._ysdk&&this._ysdk.adv;return!l||typeof l.showFullscreenAdv!="function"?(o(),{shown:!1,skipped:!0,reason:"no_sdk"}):new Promise(c=>{let h=!1,u=d=>{h||(h=!0,this.lastMidgameTs=this.nowFn(),o(),c(d))};try{l.showFullscreenAdv({callbacks:{onOpen:()=>{a()},onClose:d=>{u({shown:d!==!1,skipped:!1})},onError:d=>{u({shown:!1,skipped:!1,error:d||"ad_error"})}}})}catch(d){u({shown:!1,skipped:!1,error:d})}})}return o(),{shown:!1,skipped:!0,reason:"itch"}}async requestRewardedAd(e,t={}){if(this.adActive)return{rewarded:!1,placement:e,reason:"busy"};if(!this.supportsRewardedAds())return{rewarded:!1,placement:e,reason:"itch"};let n=typeof t.onPauseAndMute=="function"?t.onPauseAndMute:()=>{},i=typeof t.onResumeAndUnmute=="function"?t.onResumeAndUnmute:()=>{};this.gameplayStop(),this.adActive=!0;let r=!1,a=()=>{r||(r=!0,n())},o=()=>{this.adActive=!1,r&&(r=!1,i())};if(this.target==="poki"){let l=this._getPokiSDK();if(!l||typeof l.rewardedBreak!="function")return o(),{rewarded:!1,placement:e,reason:"no_sdk"};try{let c=await l.rewardedBreak(()=>{a()});return o(),{rewarded:c===!0,placement:e}}catch(c){return o(),{rewarded:!1,placement:e,error:c}}}if(this.target==="crazygames"){let l=this._getCrazySDK();return!l||!l.ad||typeof l.ad.requestAd!="function"?(o(),{rewarded:!1,placement:e,reason:"no_sdk"}):new Promise(c=>{let h=!1,u=d=>{h||(h=!0,o(),c(d))};try{l.ad.requestAd("rewarded",{adStarted:()=>{a()},adFinished:()=>{u({rewarded:!0,placement:e})},adError:d=>{u({rewarded:!1,placement:e,error:d||"ad_error"})}})}catch(d){u({rewarded:!1,placement:e,error:d})}})}if(this.target==="yandex"){let l=this._ysdk&&this._ysdk.adv;return!l||typeof l.showRewardedVideo!="function"?(o(),{rewarded:!1,placement:e,reason:"no_sdk"}):new Promise(c=>{let h=!1,u=!1,d=f=>{h||(h=!0,o(),c(f))};try{l.showRewardedVideo({callbacks:{onOpen:()=>{a()},onRewarded:()=>{u=!0},onClose:()=>{d({rewarded:u,placement:e})},onError:f=>{d({rewarded:!1,placement:e,error:f||"ad_error"})}}})}catch(f){d({rewarded:!1,placement:e,error:f})}})}return o(),{rewarded:!1,placement:e,reason:"itch"}}getItem(e){if(this.target==="crazygames"){let t=this._getCrazySDK();if(t&&t.data&&typeof t.data.getItem=="function")try{let n=t.data.getItem(e);if(n!=null)return n}catch{}}return Tu(e)}setItem(e,t){let n=String(t);if(this.target==="crazygames"){let i=this._getCrazySDK();if(i&&i.data&&typeof i.data.setItem=="function")try{i.data.setItem(e,n)}catch{}}wu(e,n)}dispose(){if(this._disposed=!0,this.gameplayStop(),this._cgSettingsListener){let e=this._getCrazySDK();try{e?.game?.removeSettingsChangeListener?.(this._cgSettingsListener)}catch{}this._cgSettingsListener=null}this._muteListeners.clear()}};function gc(s,e){let i=document.createElement("canvas");i.width=720,i.height=1080;let r=i.getContext("2d");if(!r)return"";let a=e.language==="zh",o=e.state==="victory";if(r.fillStyle="#140E0A",r.fillRect(0,0,720,1080),s)try{r.drawImage(s,0,0,720,1080)}catch{}let l=r.createLinearGradient(0,0,0,320);l.addColorStop(0,"rgba(14, 9, 6, 0.88)"),l.addColorStop(1,"rgba(14, 9, 6, 0.0)"),r.fillStyle=l,r.fillRect(0,0,720,320);let c=r.createLinearGradient(0,660,0,1080);c.addColorStop(0,"rgba(14, 9, 6, 0.0)"),c.addColorStop(.45,"rgba(14, 9, 6, 0.82)"),c.addColorStop(1,"rgba(10, 7, 5, 0.96)"),r.fillStyle=c,r.fillRect(0,660,720,420),r.strokeStyle="rgba(244, 224, 188, 0.35)",r.lineWidth=3,r.strokeRect(24,24,672,1032),r.fillStyle="#F7EFE2",r.font='700 44px Georgia, "Times New Roman", serif',r.textAlign="left",r.textBaseline="top",r.fillText("TOFU SLASHER 3D",48,48),r.fillStyle="rgba(244, 215, 168, 0.8)",r.font="600 20px sans-serif";let h={normal:a?"\u666E\u901A \xB7 \u5927\u53A8\u6A21\u5F0F":"CHEF MODE (NORMAL)",hard:a?"\u56F0\u96BE \xB7 \u5C45\u5408\u65A9\u6A21\u5F0F":"IAIDO MODE (HARD)",extreme:a?"\u6781\u9650 \xB7 \u4E09\u5200\u6D41\u6A21\u5F0F":"3-BLADE MODE (EXTREME)"};r.fillText(h[e.difficulty]||h.normal,50,102),r.save(),r.translate(628,92),r.rotate(.06),r.fillStyle="#B8251E",r.fillRect(-38,-38,76,76),r.strokeStyle="#F5DFC4",r.lineWidth=2.5,r.strokeRect(-33,-33,66,66),r.fillStyle="#FBF4EA",r.font="700 26px serif",r.textAlign="center",r.textBaseline="middle",r.fillText("\u65AC\u6483",0,-13),r.fillText("\u8C46\u8150",0,15),r.restore(),r.textAlign="center",r.fillStyle=o?"#F6D365":"#FF7657",r.font="800 54px Georgia, serif";let u=o?a?"\u8C46\u8150\u89D2\u649E\u98DE\u5927\u53A8\uFF01":"CHEF KNOCKED OUT!":a?"\u60E8\u53D8\u5473\u564C\u6C64\u8C46\u8150\u4E01\u2026":"DICED INTO MISO SOUP";r.fillText(u,720/2,765);let d=[{label:a?"\u63A8\u8FDB\u8DDD\u79BB":"DISTANCE",value:`${Math.round(e.distanceTraveled)} / 300 cm`},{label:a?"\u5269\u4F59\u8C46\u8150":"TOFU LEFT",value:`${e.remainingPct.toFixed(1)}%`},{label:a?"\u64E6\u5200\u6B21\u6570":"GRAZES",value:`${e.grazeCount}`},{label:a?"\u6700\u7EC8\u5F97\u5206":"SCORE",value:`${Math.round(e.score)}`}],f=148,g=112,_=16,m=(720-(f*4+_*3))/2,p=845;for(let M=0;M<d.length;M+=1){let b=m+M*(f+_);r.fillStyle="rgba(28, 20, 15, 0.85)",r.fillRect(b,p,f,g),r.strokeStyle="rgba(244, 214, 168, 0.28)",r.lineWidth=1.5,r.strokeRect(b,p,f,g),r.fillStyle="rgba(235, 214, 185, 0.72)",r.font="600 15px sans-serif",r.textAlign="center",r.fillText(d[M].label,b+f/2,p+26),r.fillStyle="#FFF7EA",r.font="800 24px Georgia, serif",r.fillText(d[M].value,b+f/2,p+70)}r.fillStyle="rgba(245, 232, 210, 0.72)",r.font="600 20px sans-serif",r.textAlign="center",r.fillText(a?"\u4F60\u80FD\u4FDD\u7559\u591A\u5C11\u8C46\u8150\u95EF\u8FC7 300 cm \u5200\u9635\uFF1F":"How much tofu can you save across 300 cm?",720/2,1002);try{return i.toDataURL("image/png")}catch{return""}}function li(s,e){return[s[0]-e[0],s[1]-e[1],s[2]-e[2]]}function ln(s,e){return s[0]*e[0]+s[1]*e[1]+s[2]*e[2]}function ci(s,e){return[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]]}function Au(s){return Math.hypot(s[0],s[1],s[2])}function Bi(s){let e=Au(s);return e<1e-9?[0,1,0]:[s[0]/e,s[1]/e,s[2]/e]}function To(s,e){let t=s[0]-e[0],n=s[1]-e[1],i=s[2]-e[2];return t*t+n*n+i*i}function Eo(s){if(!s||s.length<3)return 0;let e=s[0],t=0,n=0,i=0;for(let r=1;r<s.length-1;r+=1){let a=li(s[r],e),o=li(s[r+1],e),l=ci(a,o);t+=l[0],n+=l[1],i+=l[2]}return .5*Math.hypot(t,n,i)}function wo(s){if(!s||s.length<3)return[];let e=[];for(let t=0;t<s.length;t+=1){let n=s[t];if(!Number.isFinite(n[0])||!Number.isFinite(n[1])||!Number.isFinite(n[2]))continue;let i=e.length>0?e[e.length-1]:null;(!i||To(n,i)>1e-4*1e-4)&&e.push([n[0],n[1],n[2]])}for(;e.length>1&&To(e[0],e[e.length-1])<=1e-4*1e-4;)e.pop();return e.length>=3?e:[]}function vr(s,e){if(s.length<3)return s;let t=s[0],n=0,i=0,r=0;for(let o=1;o<s.length-1;o+=1){let l=ci(li(s[o],t),li(s[o+1],t));n+=l[0],i+=l[1],r+=l[2]}return n*e[0]+i*e[1]+r*e[2]<0?s.slice().reverse():s}function Ao(s=.42,e=.28,t=.42){let i=e*2;return{faces:[{verts:[[-s,i,t],[s,i,t],[s,i,-t],[-s,i,-t]],normal:[0,1,0],isCut:!1},{verts:[[-s,0,-t],[s,0,-t],[s,0,t],[-s,0,t]],normal:[0,-1,0],isCut:!1},{verts:[[s,0,t],[s,0,-t],[s,i,-t],[s,i,t]],normal:[1,0,0],isCut:!1},{verts:[[-s,0,-t],[-s,0,t],[-s,i,t],[-s,i,-t]],normal:[-1,0,0],isCut:!1},{verts:[[-s,0,t],[s,0,t],[s,i,t],[-s,i,t]],normal:[0,0,1],isCut:!1},{verts:[[s,0,-t],[-s,0,-t],[-s,i,-t],[s,i,-t]],normal:[0,0,-1],isCut:!1}]}}function Ro(s,e,t,n){if(!s||!Array.isArray(s.faces))return s;for(let i=0;i<s.faces.length;i+=1){let r=s.faces[i].verts;for(let a=0;a<r.length;a+=1)r[a][0]+=e,r[a][1]+=t,r[a][2]+=n}return s}function An(s){if(!s||!Array.isArray(s.faces)||s.faces.length<4)return 0;let e=0;for(let n=0;n<s.faces.length;n+=1){let i=s.faces[n].verts;if(i.length<3)continue;let r=i[0];for(let a=1;a<i.length-1;a+=1){let o=i[a],l=i[a+1];e+=ln(r,ci(o,l))}}let t=e/6;return Number.isFinite(t)?Math.max(0,t):0}function Oi(s){let e=1/0,t=1/0,n=1/0,i=-1/0,r=-1/0,a=-1/0,o=0,l=0,c=0,h=0;if(s&&Array.isArray(s.faces))for(let u=0;u<s.faces.length;u+=1){let d=s.faces[u].verts;for(let f=0;f<d.length;f+=1){let g=d[f];g[0]<e&&(e=g[0]),g[1]<t&&(t=g[1]),g[2]<n&&(n=g[2]),g[0]>i&&(i=g[0]),g[1]>r&&(r=g[1]),g[2]>a&&(a=g[2]),o+=g[0],l+=g[1],c+=g[2],h+=1}}return h===0?{minX:0,maxX:0,minY:0,maxY:0,minZ:0,maxZ:0,cx:0,cy:0,cz:0}:{minX:e,maxX:i,minY:t,maxY:r,minZ:n,maxZ:a,cx:o/h,cy:l/h,cz:c/h}}function Ru(s,e){let t=[];for(let d=0;d<s.length;d+=1){let f=s[d];if(!Number.isFinite(f[0])||!Number.isFinite(f[1])||!Number.isFinite(f[2]))continue;let g=!1;for(let _=0;_<t.length;_+=1)if(To(f,t[_])<=4e-8){g=!0;break}g||t.push([f[0],f[1],f[2]])}if(t.length<3)return[];let i=0,r=0,a=0;for(let d=0;d<t.length;d+=1)i+=t[d][0],r+=t[d][1],a+=t[d][2];let o=[i/t.length,r/t.length,a/t.length],l=Math.abs(e[1])<.9?[0,1,0]:[1,0,0],c=Bi(ci(l,e)),h=Bi(ci(e,c)),u=t.map(d=>{let f=li(d,o);return{p:d,angle:Math.atan2(ln(f,h),ln(f,c))}});return u.sort((d,f)=>d.angle-f.angle),wo(u.map(d=>d.p))}function _c(s,e,t){if(!s||!Array.isArray(s.faces)||s.faces.length<4)return{sliced:!1,posPoly:null,negPoly:null,posVolume:0,negVolume:0};let n=Bi(t),i=e,r=!1,a=!1;for(let _=0;_<s.faces.length;_+=1){let m=s.faces[_].verts;for(let p=0;p<m.length;p+=1){let M=ln(li(m[p],i),n);M>1e-5?r=!0:M<-1e-5&&(a=!0)}}if(!r||!a){let _=An(s);return r&&!a?{sliced:!1,posPoly:s,negPoly:null,posVolume:_,negVolume:0}:{sliced:!1,posPoly:null,negPoly:s,posVolume:0,negVolume:_}}let o=[],l=[],c=[];for(let _=0;_<s.faces.length;_+=1){let m=s.faces[_],p=m.verts,M=p.length;if(M<3)continue;let b=new Array(M);for(let I=0;I<M;I+=1)b[I]=ln(li(p[I],i),n);let v=[],w=[];for(let I=0;I<M;I+=1){let x=p[I],y=p[(I+1)%M],A=b[I],L=b[(I+1)%M],U=A>=-1e-5,k=A<=1e-5;if(U&&v.push(x),k&&w.push(x),Math.abs(A)<=1e-5&&c.push(x),A>1e-5&&L<-1e-5||A<-1e-5&&L>1e-5){let q=A-L,H=Math.abs(q)>1e-9?Math.max(0,Math.min(1,A/q)):.5,te=[x[0]+(y[0]-x[0])*H,x[1]+(y[1]-x[1])*H,x[2]+(y[2]-x[2])*H];v.push(te),w.push(te),c.push(te)}}let T=wo(v);T.length>=3&&Eo(T)>1e-6&&o.push({verts:vr(T,m.normal),normal:[m.normal[0],m.normal[1],m.normal[2]],isCut:m.isCut});let P=wo(w);P.length>=3&&Eo(P)>1e-6&&l.push({verts:vr(P,m.normal),normal:[m.normal[0],m.normal[1],m.normal[2]],isCut:m.isCut})}let h=Ru(c,n);if(h.length>=3&&Eo(h)>1e-6){let _=[n[0],n[1],n[2]],m=[-n[0],-n[1],-n[2]];o.push({verts:vr(h.map(p=>[p[0],p[1],p[2]]),m),normal:m,isCut:!0}),l.push({verts:vr(h.map(p=>[p[0],p[1],p[2]]),_),normal:_,isCut:!0})}let u=o.length>=4?{faces:o}:null,d=l.length>=4?{faces:l}:null,f=u?An(u):0,g=d?An(d):0;if(f<=1e-6||g<=1e-6){let _=An(s);return f>=g?{sliced:!1,posPoly:s,negPoly:null,posVolume:_,negVolume:0}:{sliced:!1,posPoly:null,negPoly:s,posVolume:0,negVolume:_}}return{sliced:!0,posPoly:u,negPoly:d,posVolume:f,negVolume:g}}function Ts(s){if(!s||!Array.isArray(s.faces))return{vertices:new Float32Array(0),vertexCount:0};let e=0;for(let i=0;i<s.faces.length;i+=1){let r=s.faces[i].verts.length;r>=3&&(e+=r-2)}let t=new Float32Array(e*3*9),n=0;for(let i=0;i<s.faces.length;i+=1){let r=s.faces[i],a=r.verts;if(a.length<3)continue;let o=Bi(r.normal),l=Math.abs(o[1])<.9?[0,1,0]:[1,0,0],c=Bi(ci(l,o)),h=Bi(ci(o,c)),u=r.isCut?1:0,d=a[0],f=ln(d,c)*1.4+.5,g=ln(d,h)*1.4+.5;for(let _=1;_<a.length-1;_+=1){let m=a[_],p=a[_+1],M=ln(m,c)*1.4+.5,b=ln(m,h)*1.4+.5,v=ln(p,c)*1.4+.5,w=ln(p,h)*1.4+.5;t[n++]=d[0],t[n++]=d[1],t[n++]=d[2],t[n++]=o[0],t[n++]=o[1],t[n++]=o[2],t[n++]=f,t[n++]=g,t[n++]=u,t[n++]=m[0],t[n++]=m[1],t[n++]=m[2],t[n++]=o[0],t[n++]=o[1],t[n++]=o[2],t[n++]=M,t[n++]=b,t[n++]=u,t[n++]=p[0],t[n++]=p[1],t[n++]=p[2],t[n++]=o[0],t[n++]=o[1],t[n++]=o[2],t[n++]=v,t[n++]=w,t[n++]=u}}return{vertices:t,vertexCount:n/9}}var Co="tofu_slasher_3d_portal_state_v1",yc="tofu_slasher_3d_portal_board_v1",Cu=[{rank:1,username:"KINU_MASTER",score:11850},{rank:2,username:"HINOKI_EDGE",score:9640},{rank:3,username:"IAIDO_TOFU",score:7820},{rank:4,username:"MISO_SURVIVOR",score:5410},{rank:5,username:"SILK_CORNER",score:3890}];function hi(){return{language:"en",muted:!1,modes:{normal:{bestCm:0,bestPct:0,bestScore:0,cleared:!1},hard:{bestCm:0,bestPct:0,bestScore:0,cleared:!1},extreme:{bestCm:0,bestPct:0,bestScore:0,cleared:!1}},segments:{50:0,100:0,150:0,200:0,250:0,300:0},totalRuns:0,totalClears:0}}var Mr=class{constructor(e=null){this.portalSdk=e,this.saveTimer=null,this.pendingState=null,this.disposed=!1,this.memoryState=hi(),this.memoryBoard=Cu.map(t=>({...t})),this._hydrate()}_readRaw(e){if(this.portalSdk&&typeof this.portalSdk.getItem=="function"){let t=this.portalSdk.getItem(e);if(t!=null)return t}try{if(typeof globalThis<"u"&&globalThis.localStorage)return globalThis.localStorage.getItem(e)}catch{}return null}_writeRaw(e,t){if(this.portalSdk&&typeof this.portalSdk.setItem=="function"){this.portalSdk.setItem(e,t);return}try{typeof globalThis<"u"&&globalThis.localStorage&&globalThis.localStorage.setItem(e,t)}catch{}}_hydrate(){try{let e=this._readRaw(Co);if(e){let n=JSON.parse(e);n&&typeof n=="object"&&(this.memoryState=this._mergeState(n))}let t=this._readRaw(yc);if(t){let n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(this.memoryBoard=n)}}catch{}}_mergeState(e){let t=hi();if(!e||typeof e!="object")return t;if((e.language==="zh"||e.language==="en")&&(t.language=e.language),typeof e.muted=="boolean"&&(t.muted=e.muted),typeof e.totalRuns=="number"&&(t.totalRuns=e.totalRuns),typeof e.totalClears=="number"&&(t.totalClears=e.totalClears),e.modes&&typeof e.modes=="object")for(let n of["normal","hard","extreme"]){let i=e.modes[n];i&&typeof i=="object"&&(t.modes[n]={bestCm:Math.max(0,Number(i.bestCm)||0),bestPct:Math.max(0,Number(i.bestPct)||0),bestScore:Math.max(0,Number(i.bestScore)||0),cleared:!!i.cleared})}if(e.segments&&typeof e.segments=="object")for(let n of[50,100,150,200,250,300])t.segments[n]=Math.max(0,Number(e.segments[n])||0);return t}_sortedBoard(e=10){let t=this.memoryBoard.slice().sort((i,r)=>r.score-i.score);t.forEach((i,r)=>{i.rank=r+1});let n=t.find(i=>i.username==="YOU");return{ok:!0,entries:t.slice(0,e),userRank:n?n.rank:null}}async loadState(){return this.disposed?{ok:!1,state:null}:{ok:!0,state:this._mergeState(this.memoryState)}}saveState(e,t=!1){if(this.disposed||!e||typeof e!="object")return Promise.resolve({ok:!1});let n=this._mergeState(e);if(this.memoryState=n,this.pendingState=n,this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),t){let i=this.pendingState;return this.pendingState=null,this._writeRaw(Co,JSON.stringify(i)),Promise.resolve({ok:!0})}return new Promise(i=>{this.saveTimer=setTimeout(()=>{if(this.saveTimer=null,this.disposed||!this.pendingState){i({ok:!1});return}let r=this.pendingState;this.pendingState=null,this._writeRaw(Co,JSON.stringify(r)),i({ok:!0})},280)})}async submitScore(e,t=10){let n=Math.max(0,Math.floor(Number(e)||0));if(n<=0)return this.fetchLeaderboard(t);let i=this.memoryBoard.find(r=>r.username==="YOU");return i?i.score=Math.max(i.score,n):this.memoryBoard.push({rank:0,username:"YOU",score:n}),this._writeRaw(yc,JSON.stringify(this.memoryBoard)),this._sortedBoard(t)}async fetchLeaderboard(e=10){return this._sortedBoard(e)}dispose(){this.disposed=!0,this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),this.pendingState=null}};var Rn=300,Jt=1.55,mn=1.24,xc=6,Pu=10,Po=16.5,Vt=-18,zt=-20.8,vc=.28,xt=.32,Mc=.24,Iu=Math.cbrt(.5),Io=[{index:0,minCm:0,maxCm:50,enText:"Ram his forehead with your corner",zhText:"\u7528\u8C46\u8150\u89D2\uFF0C\u649E\u4ED6\u7684\u8111\u95E8",jaText:"\u8C46\u8150\u306E\u89D2\u3067\u3001\u3042\u3044\u3064\u306E\u984D\u3092\u3076\u3064\u3051\u308D",taikoInterval:.78},{index:1,minCm:50,maxCm:100,enText:"Slashes are getting faster",zhText:"\u65A9\u51FB\u53D8\u5FEB\u4E86",jaText:"\u65AC\u6483\u304C\u901F\u304F\u306A\u3063\u3066\u304D\u305F",taikoInterval:.64},{index:2,minCm:100,maxCm:150,enText:"A second knife joins in \u2014 don't get diced!",zhText:"\u83DC\u5200\uFF0C\u518D\u6DFB\u4E00\u628A",jaText:"\u5305\u4E01\u304C\u3001\u3082\u3046\u4E00\u672C",taikoInterval:.56},{index:3,minCm:150,maxCm:200,enText:"Invisible slashes \u2014 watch the board!",zhText:"\u770B\u4E0D\u89C1\u7684\u65A9\u51FB\u3002\u76EF\u51C6\u843D\u5200\u5904",jaText:"\u898B\u3048\u306A\u3044\u65AC\u6483\u3002\u843D\u5200\u7B87\u6240\u3092\u898B\u6975\u3081\u308D",taikoInterval:.5},{index:4,minCm:200,maxCm:250,enText:"Even faster",zhText:"\u8FD8\u8981\u66F4\u5FEB",jaText:"\u3082\u3063\u3068\u901F\u304F",taikoInterval:.42},{index:5,minCm:250,maxCm:300,enText:"Shredding the whole kitchen!",zhText:"\u8FDE\u53A8\u623F\u5E26\u4F60\uFF0C\u4E00\u8D77\u5207\u788E",jaText:"\u53A8\u623F\u3054\u3068\u3001\u5207\u308A\u523B\u3093\u3067\u3084\u308B",taikoInterval:.35}];function Lu(s){let e=s&&typeof s=="object"?s:{},t=["normal","hard","extreme"].includes(e.difficulty)?e.difficulty:"normal",n=["en","zh","ja"].includes(e.language)?e.language:"en",i=Number(e.sensitivity),r=Number.isFinite(i)?Math.max(.5,Math.min(2,i)):1,a=e.soundEnabled!==!1;return{difficulty:t,language:n,sensitivity:r,soundEnabled:a}}var Sr=class{constructor(e,t,n,i=null){this.cfg=Lu(e),this.audio=t,this.storage=n,this.portalSdk=i,this.difficulty=this.cfg.difficulty,this.language=this.cfg.language,this.sensitivity=this.cfg.sensitivity,this.muted=!this.cfg.soundEnabled,this.state="title",this.modal=null,this.adPaused=!1,this.adBusy=!1,this.reviveUsedThisRun=!1,this.doubleScoreClaimed=!1,this.time=0,this.hitstop=0,this.shake=0,this.flashAlpha=0,this.ultimateBlend=0,this.tofuPoly=Ao(vc,xt,Mc),this.initialVolume=An(this.tofuPoly),this.tofuMesh=Ts(this.tofuPoly),this.tofuBounds=Oi(this.tofuPoly),this.remainingPct=100,this.tofuX=0,this.tofuZ=0,this.targetX=0,this.tofuVx=0,this.tofuTilt=0,this.tofuJiggle=0,this.distanceTraveled=0,this.distanceRemaining=Rn,this.isPractice=!1,this.practiceStartCm=0,this.currentPhase=0,this.score=0,this.grazeCount=0,this.sliceCount=0,this.lastSegmentMarked=0,this.cageCalloutShown=!1,this.phaseBanner=null,this.grazeBannerTimer=0,this.sliceAlertTimer=0,this.chefAnim={swingTimer:0,swingSide:1,glint:0,dualKnives:!1,koRecoil:0},this.attackCooldown=1,this.activeSlashes=[],this.slashArcs=[],this.iaidoGroup=[],this.iaidoDetonateTimer=0,this.iaidoClicked=!1,this.taikoTimer=.5,this.taikoBeat=0,this.attackSerial=0,this.waterStains=[],this.chunks=[],this.particles=[],this.kitchenShards=[],this._initKitchenShards(),this.resultTimer=0,this.koImpactPlayed=!1,this.misoCubes=[],this.defeatDice=[],this.keys=new Set,this.savedState=hi(),this.leaderboardEntries=[],this.leaderboardUserRank=null,this.leaderboardLoading=!1}_initKitchenShards(){this.kitchenShards=[];for(let e=0;e<28;e+=1){let t=e%7-3,n=Math.floor(e/7);this.kitchenShards.push({baseX:t*1.35+(e*19%10-5)*.08,baseY:.75+n*1.15+e*11%7*.06,baseZ:zt+.4+e%3*.35,sx:.55+e%4*.22,sy:.48+(e+1)%3*.24,sz:.14+e%2*.12,driftX:(t===0?e%2===0?.5:-.5:Math.sign(t))*(.45+e%4*.22),driftY:(n-1.2)*.35+.15,driftZ:.45+e%3*.35,rotSpeedX:(e%2===0?1:-1)*(.5+e%5*.18),rotSpeedY:(e%3===0?1:-1)*(.4+e%4*.22),lit:e%3===0})}}supportsRewardedAds(){return!!(this.portalSdk&&this.portalSdk.supportsRewardedAds())}canRevive(){return this.state==="defeat"&&this.supportsRewardedAds()&&!this.reviveUsedThisRun&&!this.adBusy}canDoubleScore(){return(this.state==="victory"||this.state==="defeat")&&this.supportsRewardedAds()&&!this.doubleScoreClaimed&&Math.round(this.score)>0&&!this.adBusy}applySavedState(e){!e||typeof e!="object"||(this.savedState={...hi(),...e,modes:{...hi().modes,...e.modes||{}},segments:{...hi().segments,...e.segments||{}}},["en","zh","ja"].includes(e.language)&&(this.language=e.language),typeof e.muted=="boolean"&&(this.muted=e.muted,this.audio&&this.audio.setMuted(this.muted)))}setDifficulty(e){["normal","hard","extreme"].includes(e)&&(this.difficulty=e)}toggleLanguage(){let e=["en","zh","ja"],t=e.indexOf(this.language);this.language=e[(t+1)%e.length],this.savedState.language=this.language,this.storage&&this.storage.saveState(this.savedState)}toggleMute(){this.muted=!this.muted,this.savedState.muted=this.muted,this.audio&&this.audio.setMuted(this.muted),this.storage&&this.storage.saveState(this.savedState)}openModal(e){this.modal=e,this.state==="playing"&&this.portalSdk?.gameplayStop?.(),e==="leaderboard"&&this.storage&&(this.leaderboardLoading=!0,this.storage.fetchLeaderboard(10).then(t=>{this.leaderboardLoading=!1,t&&t.ok&&(this.leaderboardEntries=t.entries||[],this.leaderboardUserRank=t.userRank??null)}))}closeModal(){this.modal=null,this.state==="playing"&&!this.adPaused&&this.portalSdk?.gameplayStart?.()}returnToTitle(){this.portalSdk?.gameplayStop?.(),this.state="title",this.modal=null,this.activeSlashes=[],this.slashArcs=[],this.iaidoGroup=[],this.waterStains=[],this.chunks=[],this.particles=[],this.defeatDice=[],this.ultimateBlend=0,this.distanceTraveled=0,this.distanceRemaining=Rn,this.tofuZ=0,this._resetTofu(),this.audio&&this.audio.stopAmbience()}_resetTofu(e=1){this.tofuPoly=Ao(vc*e,xt*e,Mc*e),e===1&&(this.initialVolume=An(this.tofuPoly)),this.tofuMesh=Ts(this.tofuPoly),this.tofuBounds=Oi(this.tofuPoly),this.remainingPct=Math.max(0,Math.min(100,An(this.tofuPoly)/this.initialVolume*100)),this.tofuX=0,this.targetX=0,this.tofuVx=0,this.tofuTilt=0,this.tofuJiggle=0}startRun(e={}){let t=e.difficulty||this.difficulty,n=Math.max(0,Math.min(250,Number(e.practiceStartCm)||0));this.difficulty=["normal","hard","extreme"].includes(t)?t:"normal",this.isPractice=n>0,this.practiceStartCm=n,this.modal=null,this.state="playing",this.reviveUsedThisRun=!1,this.doubleScoreClaimed=!1,this._resetTofu(1),this.distanceTraveled=n,this.distanceRemaining=Rn-n,this.tofuZ=-(this.distanceTraveled/Rn)*Po,this.currentPhase=Math.min(5,Math.floor(this.distanceTraveled/50)),this.lastSegmentMarked=Math.floor(this.distanceTraveled/50)*50,this.cageCalloutShown=!1,this.score=0,this.grazeCount=0,this.sliceCount=0,this.hitstop=0,this.shake=0,this.flashAlpha=0,this.ultimateBlend=this.currentPhase===5?.8:0,this.activeSlashes=[],this.slashArcs=[],this.iaidoGroup=[],this.iaidoDetonateTimer=0,this.iaidoClicked=!1,this.waterStains=[],this.chunks=[],this.particles=[],this.defeatDice=[],this.attackCooldown=.85,this.taikoTimer=.4,this.taikoBeat=0,this.resultTimer=0,this.koImpactPlayed=!1,this.chefAnim={swingTimer:0,swingSide:1,glint:.4,dualKnives:this.currentPhase>=2||this.difficulty==="extreme",koRecoil:0},this.difficulty==="hard"&&this.currentPhase===0?this._triggerCustomBanner("Lingering cuts detonate on sheath-click","\u542C\u89C1\u53CE\u5200\u58F0\u518D\u8EB2","\u53CE\u5200\u306E\u97F3\u3067\u65AC\u6483\u304C\u70B8\u88C2\u3059\u308B"):this.difficulty==="extreme"&&this.currentPhase===0?this._triggerCustomBanner("Thread between the three blades","\u94BB\u8FDB\u4E09\u5203\u4E4B\u95F4","\u4E09\u5203\u306E\u9699\u9593\u3092\u304F\u3050\u308A\u629C\u3051\u308D"):this._triggerPhaseBanner(this.currentPhase),this.audio&&(this.audio.unlock(),this.audio.startAmbience(),this.audio.playUnsheathe(1)),this.portalSdk?.gameplayStart?.()}_makeAdHooks(){return{onPauseAndMute:()=>{this.adPaused=!0,this.keys.clear(),this.audio&&this.audio.setAdMuted(!0)},onResumeAndUnmute:()=>{this.adPaused=!1,this.audio&&this.audio.setAdMuted(!1)}}}async requestPlayAgainWithAd(){if(this.adBusy)return{started:!1,reason:"busy"};this.adBusy=!0;let e={shown:!1,skipped:!0,reason:"no_sdk"};try{this.portalSdk&&(e=await this.portalSdk.requestMidgameAd(this._makeAdHooks()))}finally{this.adBusy=!1,this.adPaused=!1,this.audio&&this.audio.setAdMuted(!1)}return this.startRun({difficulty:this.difficulty,practiceStartCm:this.isPractice?this.practiceStartCm:0}),{started:!0,adResult:e}}async requestReviveAd(){if(!this.canRevive())return{rewarded:!1,reason:"unavailable"};this.adBusy=!0;let e={rewarded:!1,placement:"revive"};try{e=await this.portalSdk.requestRewardedAd("revive",this._makeAdHooks())}finally{this.adBusy=!1,this.adPaused=!1,this.audio&&this.audio.setAdMuted(!1)}return e&&e.rewarded&&(this.reviveUsedThisRun=!0,this.state="playing",this.modal=null,this._resetTofu(Iu),this.activeSlashes=[],this.slashArcs=[],this.iaidoGroup=[],this.misoCubes=[],this.defeatDice=[],this.attackCooldown=1.35,this.flashAlpha=.25,this.audio&&(this.audio.unlock(),this.audio.startAmbience(),this.audio.playUnsheathe(.95)),this.portalSdk?.gameplayStart?.()),e}async requestDoubleScoreAd(){if(!this.canDoubleScore())return{rewarded:!1,reason:"unavailable"};this.adBusy=!0;let e={rewarded:!1,placement:"double_score"};try{e=await this.portalSdk.requestRewardedAd("double_score",this._makeAdHooks())}finally{this.adBusy=!1,this.adPaused=!1,this.audio&&this.audio.setAdMuted(!1)}if(e&&e.rewarded){if(this.doubleScoreClaimed=!0,this.score=Math.round(this.score*2),!this.isPractice){let t=this.savedState.modes[this.difficulty]||{bestCm:0,bestPct:0,bestScore:0,cleared:!1};this.score>t.bestScore&&(t.bestScore=this.score,this.savedState.modes[this.difficulty]=t),this.storage&&(this.storage.saveState(this.savedState,!0),this.storage.submitScore(this.score,10).then(n=>{n&&n.ok&&(this.leaderboardEntries=n.entries||[],this.leaderboardUserRank=n.userRank??null)}))}this.audio&&this.audio.playGraze()}return e}setTargetFromNormalizedX(e){let t=Math.max(-1,Math.min(1,Number(e)||0));this.targetX=t*mn}nudgeTargetX(e){let t=(Number(e)||0)*mn*2.1*this.sensitivity;this.targetX=Math.max(-mn,Math.min(mn,this.targetX+t))}_triggerPhaseBanner(e){let t=Io[Math.max(0,Math.min(Io.length-1,e))];this.phaseBanner={phaseIdx:t.index,enText:t.enText,zhText:t.zhText,jaText:t.jaText,timer:2.55,maxTimer:2.55}}_triggerCustomBanner(e,t,n){this.phaseBanner={phaseIdx:this.currentPhase,enText:e,zhText:t,jaText:n,timer:2.4,maxTimer:2.4}}_makeSlash(e,t,n,i,r,a,o={}){let l=Math.hypot(n,i,r)||1;return{id:++this.attackSerial,x:e,y:t,nx:n/l,ny:i/l,nz:r/l,telegraph:a,elapsed:0,phantom:!!o.phantom,iaido:!!o.iaido,isCage:!!o.isCage,halfW:o.halfW||0,startZ:o.startZ??Vt+1,currentZ:o.startZ??Vt+1,executed:!1}}_spawnWaveForPhase(){let e=this.currentPhase,t=this.difficulty,n=Math.max(-1.05,Math.min(1.05,this.tofuX+(Math.random()-.5)*.42));if(t==="hard"){let i=e<2?2:e<4?3:4,r=Math.max(.85,1.15-e*.05);this.iaidoGroup=[],this.iaidoClicked=!1,this.iaidoDetonateTimer=r+i*.22;let a=[];for(let o=0;o<i;o+=1){let l=o===0?n:(Math.random()*2-1)*1.12;for(let f=0;f<5&&!a.every(g=>Math.abs(g-l)>.42);f+=1)l=(Math.random()*2-1)*1.15;a.push(l);let c=Math.random(),h=1,u=0;c<.35?(h=.78,u=.62):c<.7&&(h=-.78,u=.62);let d=this._makeSlash(l,xt,h,u,0,this.iaidoDetonateTimer,{iaido:!0});this.iaidoGroup.push(d),this.activeSlashes.push(d)}this.chefAnim.glint=.8,this.audio&&this.audio.playUnsheathe(.85),this.attackCooldown=this.iaidoDetonateTimer+Math.max(.55,.92-e*.06);return}if(t==="extreme"){let i=(Math.random()*2-1)*.82,r=Math.max(.45,.54-e*.014),a=Math.max(.82,1.05-e*.04),o=Math.random()<.45,l=[i-r-.16,i+r+.16],c=i>=0?Math.max(-1.26,i-r-.76):Math.min(1.26,i+r+.76);l.push(c);for(let h=0;h<3;h+=1){let u=o?(h-1)*.34:0,d=this._makeSlash(l[h],xt,Math.cos(u),Math.sin(u),0,a,{phantom:e===3});this.activeSlashes.push(d)}this.chefAnim.glint=.85,this.audio&&this.audio.playUnsheathe(.92),this.attackCooldown=a+Math.max(.45,.74-e*.05);return}if(e===0){let i=Math.random(),r=1,a=0;i<.36?(r=.82,a=.57):i<.72&&(r=-.82,a=.57),this.activeSlashes.push(this._makeSlash(n,xt,r,a,0,1.08)),this.chefAnim.glint=.48,this.attackCooldown=1.32}else if(e===1){let i=Math.random(),r=1,a=0;i<.4?(r=.76,a=.65):i<.8&&(r=-.76,a=.65),this.activeSlashes.push(this._makeSlash(n,xt,r,a,0,.88)),this.chefAnim.glint=.58,this.attackCooldown=.96}else if(e===2)if(this.attackSerial%2===0){let r=Jt*.42,a=Math.max(-Jt+r+.08,Math.min(Jt-r-.08,n));this.activeSlashes.push(this._makeSlash(a,xt,1,0,0,1.25,{isCage:!0,halfW:r,startZ:Vt+1.2})),this.cageCalloutShown||(this.cageCalloutShown=!0,this._triggerCustomBanner("Don't get diced into cubes!","\u522B\u88AB\u5207\u6210\u8C46\u8150\u4E01","\u8CFD\u306E\u76EE\u306B\u5207\u3089\u308C\u308B\u306A")),this.chefAnim.glint=.72,this.attackCooldown=1.38}else{let r=(Math.random()*2-1)*.82,a=.92;this.activeSlashes.push(this._makeSlash(r-.58,xt,1,0,0,a)),this.activeSlashes.push(this._makeSlash(r+.58,xt,1,0,0,a)),this.chefAnim.glint=.68,this.attackCooldown=1.04}else if(e===3){let r=Math.random(),a=r<.35?.78:r<.7?-.78:1,o=a===1?0:.62;if(this.activeSlashes.push(this._makeSlash(n,xt,a,o,0,.96,{phantom:!0})),Math.random()<.42){let l=n>0?n-.88:n+.88;this.activeSlashes.push(this._makeSlash(l,xt,1,0,0,.96+.14,{phantom:!0}))}this.chefAnim.glint=.78,this.attackCooldown=1.02}else if(e===4){let r=this.attackSerial%2===0?1:-1,a=Math.max(-1.05,Math.min(1.05,n)),o=Math.max(-1.15,Math.min(1.15,a+r*.78));this.activeSlashes.push(this._makeSlash(a,xt,.82*r,.57,0,.85)),this.activeSlashes.push(this._makeSlash(o,xt,-.82*r,.57,0,.85+.2)),this.chefAnim.glint=.85,this.attackCooldown=.86}else{let r=(Math.random()*2-1)*.84,a=r-.56,o=r+.56,l=r>=0?Math.max(-1.26,r-1.05):Math.min(1.26,r+1.05);if(this.activeSlashes.push(this._makeSlash(a,xt,.84,.54,0,.88)),this.activeSlashes.push(this._makeSlash(o,xt,-.84,.54,0,.88)),this.activeSlashes.push(this._makeSlash(l,xt+.08,.94,.34,0,.88+.08)),Math.random()<.45){let c=r>=0?-1.18:1.18;this.activeSlashes.push(this._makeSlash(c,xt,-.76,.65,0,.88+.14))}this.chefAnim.glint=1,this.attackCooldown=.92}}_addWaterStain(e,t,n=.34){this.waterStains.push({x:Math.max(-Jt+.2,Math.min(Jt-.2,e)),z:t,r:n}),this.waterStains.length>26&&this.waterStains.shift()}_executeSlash(e){if(e.executed=!0,this.chefAnim.swingTimer=.22,this.chefAnim.swingSide=e.x>=0?1:-1,this.slashArcs.push({x:e.x,y:e.y,z:this.tofuZ,nx:e.nx,ny:e.ny,nz:e.nz,isCage:e.isCage,halfW:e.halfW,life:.18,maxLife:.18,ultimate:this.currentPhase===5}),this.audio&&this.audio.playWhoosh(1+this.currentPhase*.08),e.isCage){let h=this.tofuBounds,u=this.tofuX+h.minX,d=this.tofuX+h.maxX,f=e.x-e.halfW,g=e.x+e.halfW;if(d>f+.04&&u<g-.04){let p=Math.max(u+.08,Math.min(d-.08,this.tofuX+(this.tofuX<e.x?-.06:.06)));this._applySlicePlane(p,xt,[1,0,0]),this.state==="playing"&&this._applySlicePlane(this.tofuX,xt*1.15,[.22,.97,0]);return}Math.min(Math.abs(d-f),Math.abs(u-g))<.24&&this._awardGraze(this.tofuX>e.x?-.22:.22);return}let t=[e.nx,e.ny,e.nz];if(this._applySlicePlane(e.x,e.y,t))return;let i=this.tofuBounds,r=this.tofuX+i.cx,a=i.cy,o=(r-e.x)*t[0]+(a-e.y)*t[1],l=Math.abs(t[0])*((i.maxX-i.minX)*.5)+Math.abs(t[1])*((i.maxY-i.minY)*.5),c=Math.abs(o)-l;c>=-.02&&c<.22&&this._awardGraze(o>0?-.25:.25)}_applySlicePlane(e,t,n){let i=[e-this.tofuX,t,0],r=_c(this.tofuPoly,i,n);if(!r.sliced)return!1;let a=r.posVolume>=r.negVolume,o=a?r.posPoly:r.negPoly,l=a?r.negPoly:r.posPoly,c=a?r.negVolume:r.posVolume,h=a?-1:1,u=Oi(o),d=u.minY>.002?-u.minY:0;Ro(o,-u.cx,d,-u.cz),this.tofuX=Math.max(-mn,Math.min(mn,this.tofuX+u.cx)),this.targetX=Math.max(-mn,Math.min(mn,this.targetX+u.cx*.5)),this.tofuPoly=o,this.tofuBounds=Oi(this.tofuPoly),this.tofuMesh=Ts(this.tofuPoly);let f=An(this.tofuPoly);this.remainingPct=Math.max(0,Math.min(100,f/this.initialVolume*100)),this.sliceCount+=1,this._addWaterStain(this.tofuX+(Math.random()-.5)*.16,this.tofuZ+(Math.random()-.5)*.16,.28+Math.random()*.16);let g=Oi(l);return Ro(l,-g.cx,-g.cy,-g.cz),this.chunks.push({poly:l,mesh:Ts(l),x:this.tofuX+g.cx,y:Math.max(.08,g.cy),z:this.tofuZ+g.cz,vx:n[0]*h*(1.7+Math.random()*1.3),vy:1.4+Math.random()*1.2,vz:(Math.random()-.35)*1.1,rx:0,ry:0,rz:0,vrx:(Math.random()-.5)*8,vry:(Math.random()-.5)*8,vrz:h*(3.8+Math.random()*4.5),life:2.4,maxLife:2.4}),this._spawnParticles(this.tofuX+i[0]*.25,xt,this.tofuZ,12,"crumb"),this.hitstop=.032,this.shake=Math.min(1,.42+c/this.initialVolume*1.35),this.flashAlpha=.26,this.tofuJiggle=.4,this.sliceAlertTimer=.35,this.audio&&this.audio.playSlice(.85+c/this.initialVolume*1.5),this.remainingPct<Pu&&this._triggerDefeat(),!0}_awardGraze(e){this.grazeCount+=1,this.score+=150,this.grazeBannerTimer=.8,this._spawnParticles(this.tofuX+e,xt,this.tofuZ,10,"spark"),this.audio&&this.audio.playGraze()}_spawnParticles(e,t,n,i,r){for(let a=0;a<i;a+=1){let o=Math.random()*Math.PI*2,l=r==="spark"?1.8+Math.random()*2.6:.7+Math.random()*1.9;this.particles.push({kind:r,x:e,y:t,z:n,vx:Math.cos(o)*l,vy:r==="steam"?.42+Math.random()*.45:.85+Math.random()*2,vz:Math.sin(o)*l*.6,size:r==="spark"?.042:r==="steam"?.14:.052,life:r==="steam"?1.8:.55+Math.random()*.35,maxLife:r==="steam"?1.8:.85})}}_triggerDefeat(){this.portalSdk?.gameplayStop?.(),this.state="defeat",this.resultTimer=0,this.activeSlashes=[],this.iaidoGroup=[],this.defeatDice=[];for(let e=0;e<24;e+=1){let t=e/24*Math.PI*2+Math.random()*.4,n=.6+Math.random()*2.2;this.defeatDice.push({x:this.tofuX+(Math.random()-.5)*.32,y:.08+Math.random()*.34,z:this.tofuZ+(Math.random()-.5)*.28,vx:Math.cos(t)*n,vy:1.2+Math.random()*1.8,vz:Math.sin(t)*n,rx:Math.random()*Math.PI,ry:Math.random()*Math.PI,rz:Math.random()*Math.PI,vrx:(Math.random()-.5)*10,vry:(Math.random()-.5)*10,vrz:(Math.random()-.5)*10,size:.095+Math.random()*.025})}this.misoCubes=[];for(let e=0;e<16;e+=1){let t=e/16*Math.PI*2+Math.random()*.3,n=.16+Math.random()*.58;this.misoCubes.push({x:Math.cos(t)*n,z:Math.sin(t)*n,size:.09+Math.random()*.04,phase:Math.random()*Math.PI*2,rot:Math.random()*Math.PI})}this.audio&&(this.audio.stopAmbience(),this.audio.playDefeatSplash()),this._recordRunOutcome(!1)}_triggerVictory(){this.portalSdk?.gameplayStop?.(),this.portalSdk?.happytime?.(),this.state="victory",this.distanceTraveled=Rn,this.distanceRemaining=0,this.tofuZ=-Po,this.resultTimer=0,this.koImpactPlayed=!1,this.activeSlashes=[],this.iaidoGroup=[];let e=this.difficulty==="extreme"?1.6:this.difficulty==="hard"?1.3:1;this.score=Math.round((this.score+this.remainingPct*60+2500)*e),this.audio&&this.audio.stopAmbience(),this._recordRunOutcome(!0)}_recordRunOutcome(e){if(this.isPractice)return;this.savedState.totalRuns=(this.savedState.totalRuns||0)+1,e&&(this.savedState.totalClears=(this.savedState.totalClears||0)+1,this.savedState.segments[300]=(this.savedState.segments[300]||0)+1);let t=this.savedState.modes[this.difficulty]||{bestCm:0,bestPct:0,bestScore:0,cleared:!1},n=Math.round(this.distanceTraveled);n>t.bestCm&&(t.bestCm=n),e&&this.remainingPct>t.bestPct&&(t.bestPct=Number(this.remainingPct.toFixed(1))),this.score>t.bestScore&&(t.bestScore=Math.round(this.score)),e&&(t.cleared=!0),this.savedState.modes[this.difficulty]=t,this.storage&&(this.storage.saveState(this.savedState,!0),this.score>0&&this.storage.submitScore(Math.round(this.score),10).then(i=>{i&&i.ok&&(this.leaderboardEntries=i.entries||[],this.leaderboardUserRank=i.userRank??null)}))}update(e){if(this.adPaused)return;let t=Math.min(.05,Math.max(0,Number(e)||0));this.time+=t,this.shake=Math.max(0,this.shake-t*2.8),this.flashAlpha=Math.max(0,this.flashAlpha-t*2.4),this.grazeBannerTimer=Math.max(0,this.grazeBannerTimer-t),this.sliceAlertTimer=Math.max(0,this.sliceAlertTimer-t),this.tofuJiggle=Math.max(0,this.tofuJiggle-t*4.5),this.chefAnim.swingTimer=Math.max(0,this.chefAnim.swingTimer-t),this.chefAnim.glint=Math.max(0,this.chefAnim.glint-t*1.4),this.phaseBanner&&(this.phaseBanner.timer-=t,this.phaseBanner.timer<=0&&(this.phaseBanner=null));for(let h=this.chunks.length-1;h>=0;h-=1){let u=this.chunks[h];if(u.life-=t,u.life<=0){this.chunks.splice(h,1);continue}u.vy-=9.8*t,u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t,u.rx+=u.vrx*t,u.ry+=u.vry*t,u.rz+=u.vrz*t,u.y<.06&&Math.abs(u.x)<Jt+.15&&(u.y=.06,u.vy=Math.abs(u.vy)*.32,u.vx*=.78,u.vz*=.78)}for(let h=this.particles.length-1;h>=0;h-=1){let u=this.particles[h];if(u.life-=t,u.life<=0){this.particles.splice(h,1);continue}u.kind!=="steam"&&(u.vy-=6.5*t),u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t}for(let h=this.slashArcs.length-1;h>=0;h-=1)this.slashArcs[h].life-=t,this.slashArcs[h].life<=0&&this.slashArcs.splice(h,1);if(this.state==="title"){this.tofuX=Math.sin(this.time*.85)*.12,this.tofuZ=0,this.tofuTilt=0;return}if(this.state==="defeat"){if(this.resultTimer+=t,this.resultTimer<1.1)for(let h=0;h<this.defeatDice.length;h+=1){let u=this.defeatDice[h];u.vy-=9.8*t,u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t,u.rx+=u.vrx*t,u.ry+=u.vry*t,u.rz+=u.vrz*t,u.y<u.size*.5&&Math.abs(u.x)<Jt+.1&&(u.y=u.size*.5,u.vy=Math.abs(u.vy)*.28,u.vx*=.78,u.vz*=.78)}else Math.random()<t*8&&this._spawnParticles((Math.random()-.5)*.65,.35,(Math.random()-.5)*.65,1,"steam");return}if(this.state==="victory"){this.resultTimer+=t,!this.koImpactPlayed&&this.resultTimer>=.42&&(this.koImpactPlayed=!0,this.shake=.85,this.flashAlpha=.45,this.chefAnim.koRecoil=1,this._spawnParticles(0,1.85,Vt+.3,18,"spark"),this.audio&&this.audio.playVictoryKO());return}if(this.modal)return;if(this.hitstop>0){this.hitstop=Math.max(0,this.hitstop-t);return}let n=0;(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))&&(n-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(n+=1),n!==0&&(this.targetX=Math.max(-mn,Math.min(mn,this.targetX+n*3.1*this.sensitivity*t)));let i=this.tofuX,r=Math.min(1,t*18);this.tofuX+=(this.targetX-this.tofuX)*r,this.tofuVx=t>1e-4?(this.tofuX-i)/t:0,this.tofuTilt=Math.max(-.04,Math.min(.04,-this.tofuVx*.008)),this.distanceTraveled=Math.min(Rn,this.distanceTraveled+xc*t),this.distanceRemaining=Math.max(0,Rn-this.distanceTraveled),this.tofuZ=-(this.distanceTraveled/Rn)*Po,this.score+=xc*t*(10+this.currentPhase*3);let a=this.lastSegmentMarked+50;a<=250&&this.distanceTraveled>=a&&(this.lastSegmentMarked=a,this.isPractice||(this.savedState.segments[a]=(this.savedState.segments[a]||0)+1,this.storage&&this.storage.saveState(this.savedState)));let o=Math.min(5,Math.floor(this.distanceTraveled/50));o!==this.currentPhase&&(this.currentPhase=o,this._triggerPhaseBanner(o),o>=2&&(this.chefAnim.dualKnives=!0),this.audio&&this.audio.playUnsheathe(1.1));let l=this.currentPhase===5?1:0;this.ultimateBlend+=(l-this.ultimateBlend)*Math.min(1,t*2.2);let c=Io[this.currentPhase];if(this.taikoTimer-=t,this.taikoTimer<=0&&(this.taikoTimer=c.taikoInterval,this.taikoBeat+=1,this.audio&&this.audio.playTaiko(this.currentPhase,this.taikoBeat%4===0)),this.distanceTraveled>=Rn){this._triggerVictory();return}this.attackCooldown-=t,this.attackCooldown<=0&&this.distanceRemaining>12&&this._spawnWaveForPhase(),this.difficulty==="hard"&&this.iaidoGroup.length>0&&(this.iaidoDetonateTimer-=t,!this.iaidoClicked&&this.iaidoDetonateTimer<=.32&&(this.iaidoClicked=!0,this.audio&&this.audio.playIaidoClick()));for(let h=this.activeSlashes.length-1;h>=0;h-=1){let u=this.activeSlashes[h];if(u.elapsed+=t,u.isCage){let d=Math.max(0,Math.min(1,u.elapsed/Math.max(.05,u.telegraph)));u.currentZ=u.startZ+(this.tofuZ-u.startZ)*d}if(u.elapsed>=u.telegraph&&!u.executed&&(this._executeSlash(u),this.activeSlashes.splice(h,1),this.state!=="playing"))return}this.activeSlashes.length===0&&(this.iaidoGroup=[])}};var Zc=0,yl=1,$c=2;var xl=1,Ea=2,Sn=3,Bn=0,Bt=1,Yt=2,Hn=0,_i=1,Pt=2,vl=3,Ml=4,Kc=5,Jn=100,Jc=101,Qc=102,jc=103,eh=104,th=200,nh=201,ih=202,sh=203,Zr=204,$r=205,rh=206,ah=207,oh=208,lh=209,ch=210,hh=211,uh=212,dh=213,fh=214,Ta=0,wa=1,Aa=2,yi=3,Ra=4,Ca=5,Pa=6,Ia=7,Sl=0,ph=1,mh=2,Gn=0,gh=1,_h=2,yh=3,La=4,xh=5,vh=6,Mh=7;var bl=300,Ri=301,Ci=302,Da=303,Ua=304,or=306,xi=1e3,Kn=1001,Kr=1002,jt=1003,Sh=1004;var lr=1005;var dn=1006,Fa=1007;var ii=1008;var bn=1009,El=1010,Tl=1011,gs=1012,Na=1013,si=1014,En=1015,_s=1016,Ba=1017,Oa=1018,Pi=1020,wl=35902,Al=1021,Rl=1022,sn=1023,Cl=1024,Pl=1025,gi=1026,vi=1027,Il=1028,ka=1029,Ll=1030,za=1031;var Ha=1033,cr=33776,hr=33777,ur=33778,dr=33779,Ga=35840,Va=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,$a=37808,Ka=37809,Ja=37810,Qa=37811,ja=37812,eo=37813,to=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,fr=36492,co=36494,ho=36495,Dl=36283,uo=36284,fo=36285,po=36286;var Ns=2300,Jr=2301,Yr=2302,al=2400,ol=2401,ll=2402;var bh=3200,Eh=3201;var Ul=0,Th=1,Vn="",At="srgb",Mi="srgb-linear",Bs="linear",nt="srgb";var mi=7680;var cl=519,wh=512,Ah=513,Rh=514,Fl=515,Ch=516,Ph=517,Ih=518,Lh=519,Qr=35044;var Nl="300 es",yn=2e3,Os=2001;var On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lo=Math.PI/180,ks=180/Math.PI;function Fn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function We(s,e,t){return Math.max(e,Math.min(t,s))}function Du(s,e){return(s%e+e)%e}function Do(s,e,t){return(1-t)*s+t*e}function _n(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var O=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],b=i[4],v=i[7],w=i[2],T=i[5],P=i[8];return r[0]=a*_+o*M+l*w,r[3]=a*m+o*b+l*T,r[6]=a*p+o*v+l*P,r[1]=c*_+h*M+u*w,r[4]=c*m+h*b+u*T,r[7]=c*p+h*v+u*P,r[2]=d*_+f*M+g*w,r[5]=d*m+f*b+g*T,r[8]=d*p+f*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uo=new ke;function Bl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dh(){let s=zs("canvas");return s.style.display="block",s}var Sc={};function ri(s){s in Sc||(Sc[s]=!0,console.warn(s))}function Uh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fh(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nh(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var bc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){let s={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?Bs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Mi]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),s}var Ke=Uu();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ki,jr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=zs("canvas")),ki.width=e.width,ki.height=e.height;let n=ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ki}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fu=0,ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fo(i[a].image)):r.push(Fo(i[a]))}else r=Fo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nu=0,Ht=class s extends On{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Kn,i=Kn,r=dn,a=ii,o=sn,l=bn,c=s.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Fn(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new O(0,0),this.repeat=new O(1,1),this.center=new O(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=bl;Ht.DEFAULT_ANISOTROPY=1;var tt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,w=(p+1)/2,T=(h+d)/4,P=(u+_)/4,I=(g+m)/4;return b>v&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=P/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=I/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=P/r,i=I/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hs=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let w=Math.sqrt(b),T=Math.atan2(w,p*M);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}let v=o*M;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},No=new D,Tc=new kn,Qn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),Er.subVectors(this.max,ws),zi.subVectors(e.a,ws),Hi.subVectors(e.b,ws),Gi.subVectors(e.c,ws),Wn.subVectors(Hi,zi),Xn.subVectors(Gi,Hi),ui.subVectors(zi,Gi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return!Bo(t,zi,Hi,Gi,Er)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,zi,Hi,Gi,Er))?!1:(Tr.crossVectors(Wn,Xn),t=[Tr.x,Tr.y,Tr.z],Bo(t,zi,Hi,Gi,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new D,new D,new D,new D,new D,new D,new D,new D],cn=new D,br=new Qn,zi=new D,Hi=new D,Gi=new D,Wn=new D,Xn=new D,ui=new D,ws=new D,Er=new D,Tr=new D,di=new D;function Bo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){di.fromArray(s,r);let o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bu=new Qn,As=new D,Oo=new D,rs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);let t=As.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Oo)),this.expandByPoint(As.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new D,ko=new D,wr=new D,qn=new D,zo=new D,Ar=new D,Ho=new D,na=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ko.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=qn.dot(this.direction),l=-qn.dot(wr),c=qn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ko).addScaledVector(wr,d),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){zo.subVectors(t,e),Ar.subVectors(n,e),Ho.crossVectors(zo,Ar);let a=this.direction.dot(Ho),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);let l=o*this.direction.dot(Ar.crossVectors(qn,Ar));if(l<0)return null;let c=o*this.direction.dot(zo.cross(qn));if(c<0||l+c>a)return null;let h=-o*qn.dot(Ho);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ou,e,ku)}lookAt(e,t,n){let i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Yn.crossVectors(n,Wt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Yn.crossVectors(n,Wt)),Yn.normalize(),Rr.crossVectors(Wt,Yn),i[0]=Yn.x,i[4]=Rr.x,i[8]=Wt.x,i[1]=Yn.y,i[5]=Rr.y,i[9]=Wt.y,i[2]=Yn.z,i[6]=Rr.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],b=n[7],v=n[11],w=n[15],T=i[0],P=i[4],I=i[8],x=i[12],y=i[1],A=i[5],L=i[9],U=i[13],k=i[2],q=i[6],H=i[10],te=i[14],W=i[3],ce=i[7],de=i[11],xe=i[15];return r[0]=a*T+o*y+l*k+c*W,r[4]=a*P+o*A+l*q+c*ce,r[8]=a*I+o*L+l*H+c*de,r[12]=a*x+o*U+l*te+c*xe,r[1]=h*T+u*y+d*k+f*W,r[5]=h*P+u*A+d*q+f*ce,r[9]=h*I+u*L+d*H+f*de,r[13]=h*x+u*U+d*te+f*xe,r[2]=g*T+_*y+m*k+p*W,r[6]=g*P+_*A+m*q+p*ce,r[10]=g*I+_*L+m*H+p*de,r[14]=g*x+_*U+m*te+p*xe,r[3]=M*T+b*y+v*k+w*W,r[7]=M*P+b*A+v*q+w*ce,r[11]=M*I+b*L+v*H+w*de,r[15]=M*x+b*U+v*te+w*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+_*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,b=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,w=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=t*M+n*b+i*v+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=M*P,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*P,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*p+n*l*p)*P,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*P,e[4]=b*P,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*P,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*P,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*P,e[8]=v*P,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*P,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*P,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*P,e[12]=w*P,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*P,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*P,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,M=l*c,b=l*h,v=l*u,w=n.x,T=n.y,P=n.z;return i[0]=(1-(_+p))*w,i[1]=(f+v)*w,i[2]=(g-b)*w,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+b)*P,i[9]=(m-M)*P,i[10]=(1-(d+_))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Vi.set(i[0],i[1],i[2]).length(),a=Vi.set(i[4],i[5],i[6]).length(),o=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);let c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=yn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Os)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=yn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h,g,_;if(o===yn)g=(a+r)*u,_=-2*u;else if(o===Os)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new D,hn=new ct,Ou=new D(0,0,0),ku=new D(1,1,1),Yn=new D,Rr=new D,Wt=new D,wc=new ct,Ac=new kn,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zu=0,Rc=new D,Wi=new kn,In=new ct,Cr=new D,Rs=new D,Hu=new D,Gu=new kn,Cc=new D(1,0,0),Pc=new D(0,1,0),Ic=new D(0,0,1),Lc={type:"added"},Vu={type:"removed"},Xi={type:"childadded",child:null},Go={type:"childremoved",child:null},_t=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new fn,n=new kn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new ke}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Rs,Cr,this.up):In.lookAt(Cr,Rs,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(In),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vu),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Hu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new D(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new D,Ln=new D,Vo=new D,Dn=new D,qi=new D,Yi=new D,Dc=new D,Wo=new D,Xo=new D,qo=new D,Yo=new tt,Zo=new tt,$o=new tt,Un=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){un.subVectors(i,t),Ln.subVectors(n,t),Vo.subVectors(e,t);let a=un.dot(un),o=un.dot(Ln),l=un.dot(Vo),c=Ln.dot(Ln),h=Ln.dot(Vo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Yo.setScalar(0),Zo.setScalar(0),$o.setScalar(0),Yo.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Ln.subVectors(e,t),un.cross(Ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;qi.subVectors(i,n),Yi.subVectors(r,n),Wo.subVectors(e,n);let l=qi.dot(Wo),c=Yi.dot(Wo);if(l<=0&&c<=0)return t.copy(n);Xo.subVectors(e,i);let h=qi.dot(Xo),u=Yi.dot(Xo);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);qo.subVectors(e,r);let f=qi.dot(qo),g=Yi.dot(qo);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Yi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Dc.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Dc,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Ko(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Du(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ko(a,r,e+1/3),this.g=Ko(a,r,e),this.b=Ko(a,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Ke.fromWorkingColorSpace(Dt.copy(this),e),Math.round(We(Dt.r*255,0,255))*65536+Math.round(We(Dt.g*255,0,255))*256+Math.round(We(Dt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,i=Dt.g,r=Dt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=At){Ke.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,i=Dt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Pr);let n=Do(Zn.h,Pr.h,t),i=Do(Zn.s,Pr.s,t),r=Do(Zn.l,Pr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new He;He.NAMES=Bh;var Wu=0,zn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=_i,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zr,this.blendDst=$r,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new D,Ir=new O,Xu=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qr,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qr&&(e.usage=this.usage),e}};var Vs=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qu=0,Qt=new ct,Jo=new _t,Zi=new D,Xt=new Qn,Cs=new Qn,wt=new D,Rt=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bl(e)?Ws:Vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Xt.min,Cs.min),Xt.expandByPoint(wt),wt.addVectors(Xt.max,Cs.max),Xt.expandByPoint(wt)):(Xt.expandByPoint(Cs.min),Xt.expandByPoint(Cs.max))}Xt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),wt.add(Zi)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,d=new O,f=new O,g=new O,_=new D,m=new D;function p(I,x,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),o[I].add(_),o[x].add(_),o[y].add(_),l[I].add(m),l[x].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,x=M.length;I<x;++I){let y=M[I],A=y.start,L=y.count;for(let U=A,k=A+L;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new D,v=new D,w=new D,T=new D;function P(I){w.fromBufferAttribute(i,I),T.copy(w);let x=o[I];b.copy(x),b.sub(w.multiplyScalar(w.dot(x))).normalize(),v.crossVectors(T,x);let A=v.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,A)}for(let I=0,x=M.length;I<x;++I){let y=M[I],A=y.start,L=y.count;for(let U=A,k=A+L;U<k;U+=3)P(e.getX(U+0)),P(e.getX(U+1)),P(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new ct,fi=new na,Lr=new rs,Fc=new D,Dr=new D,Ur=new D,Fr=new D,Qo=new D,Nr=new D,Nc=new D,Br=new D,ee=class extends _t{constructor(e=new Rt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Qo.fromBufferAttribute(u,e),a?Nr.addScaledVector(Qo,h):Nr.addScaledVector(Qo.sub(t),h))}t.add(Nr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(Lr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Lr,Fc)===null||fi.origin.distanceToSquared(Fc)>(e.far-e.near)**2))&&(Uc.copy(r).invert(),fi.copy(e.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let T=o.getX(v),P=o.getX(v+1),I=o.getX(v+2);i=Or(this,p,e,n,c,h,u,T,P,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=Or(this,a,e,n,c,h,u,M,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let T=v,P=v+1,I=v+2;i=Or(this,p,e,n,c,h,u,T,P,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,b=m+1,v=m+2;i=Or(this,a,e,n,c,h,u,M,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Yu(s,e,t,n,i,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Bn,o),l===null)return null;Br.copy(o),Br.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:s}}function Or(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Dr),s.getVertexPosition(l,Ur),s.getVertexPosition(c,Fr);let h=Yu(s,e,t,n,Dr,Ur,Fr,Nc);if(h){let u=new D;Un.getBarycoord(Nc,Dr,Ur,Fr,u),i&&(h.uv=Un.getInterpolatedAttribute(i,o,l,c,u,new O)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,u,new O)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Un.getNormal(Dr,Ur,Fr,d.normal),h.face=d,h.barycoord=u}return h}var at=class s extends Rt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(_,m,p,M,b,v,w,T,P,I,x){let y=v/P,A=w/I,L=v/2,U=w/2,k=T/2,q=P+1,H=I+1,te=0,W=0,ce=new D;for(let de=0;de<H;de++){let xe=de*A-U;for(let Fe=0;Fe<q;Fe++){let Ze=Fe*y-L;ce[_]=Ze*M,ce[m]=xe*b,ce[p]=k,c.push(ce.x,ce.y,ce.z),ce[_]=0,ce[m]=0,ce[p]=T>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Fe/P),u.push(1-de/I),te+=1}}for(let de=0;de<I;de++)for(let xe=0;xe<P;xe++){let Fe=d+xe+q*de,Ze=d+xe+q*(de+1),Y=d+(xe+1)+q*(de+1),ae=d+(xe+1)+q*de;l.push(Fe,Ze,ae),l.push(Ze,Y,ae),W+=6}o.addGroup(f,W,x),f+=W,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ut(s){let e={};for(let t=0;t<s.length;t++){let n=Ii(s[t]);for(let i in n)e[i]=n[i]}return e}function Zu(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ol(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Oh={clone:Ii,merge:Ut},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xs=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new D,Bc=new O,Oc=new O,St=class extends Xs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,Oc),t.subVectors(Oc,Bc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$i=-90,Ki=1,ia=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St($i,Ki,e,t);i.layers=this.layers,this.add(i);let r=new St($i,Ki,e,t);r.layers=this.layers,this.add(r);let a=new St($i,Ki,e,t);a.layers=this.layers,this.add(a);let o=new St($i,Ki,e,t);o.layers=this.layers,this.add(o);let l=new St($i,Ki,e,t);l.layers=this.layers,this.add(l);let c=new St($i,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qs=class extends Ht{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ri,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new at(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Hn});r.uniforms.tEquirect.value=t;let a=new ee(i,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=dn),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},lt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ju={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ju)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},os=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qr,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new D,Ys=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bi=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ji,Ps=new D,Qi=new D,ji=new D,es=new O,Is=new O,kh=new ct,kr=new D,Ls=new D,zr=new D,kc=new O,jo=new O,zc=new O,ls=class extends _t{constructor(e=new bi){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ra(t,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new Ys(n,3,0,!1)),Ji.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=Ji,this.material=e,this.center=new O(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),kh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ji.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Hr(kr.set(-.5,-.5,0),ji,a,Qi,i,r),Hr(Ls.set(.5,-.5,0),ji,a,Qi,i,r),Hr(zr.set(.5,.5,0),ji,a,Qi,i,r),kc.set(0,0),jo.set(1,0),zc.set(1,1);let o=e.ray.intersectTriangle(kr,Ls,zr,!1,Ps);if(o===null&&(Hr(Ls.set(-.5,.5,0),ji,a,Qi,i,r),jo.set(0,1),o=e.ray.intersectTriangle(kr,zr,Ls,!1,Ps),o===null))return;let l=e.ray.origin.distanceTo(Ps);l<e.near||l>e.far||t.push({distance:l,point:Ps.clone(),uv:Un.getInterpolation(Ps,kr,Ls,zr,kc,jo,zc,new O),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hr(s,e,t,n,i,r){es.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Is.x=r*es.x-i*es.y,Is.y=i*es.x+r*es.y):Is.copy(es),s.copy(e),s.x+=Is.x,s.y+=Is.y,s.applyMatrix4(kh)}var el=new D,Qu=new D,ju=new ke,gn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=el.subVectors(n,t).cross(Qu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ju.getNormalMatrix(e),i=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new rs,Gr=new D,cs=class{constructor(e=new gn,t=new gn,n=new gn,i=new gn,r=new gn,a=new gn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+a,d+h,m+g,v+M).normalize(),n[3].setComponents(l-a,d-h,m-g,v-M).normalize(),n[4].setComponents(l-o,d-u,m-_,v-b).normalize(),t===yn)n[5].setComponents(l+o,d+u,m+_,v+b).normalize();else if(t===Os)n[5].setComponents(o,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ei=class extends Ht{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends Ht{constructor(e,t,n,i,r,a,o,l,c,h=gi){if(h!==gi&&h!==vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gi&&(n=si),n===void 0&&h===vi&&(n=Pi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new O:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new ct;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(We(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hs=class extends qt{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new O){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},aa=class extends hs{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Vr=new D,tl=new kl,nl=new kl,il=new kl,oa=class extends qt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Vr.subVectors(i[0],i[1]).add(i[0]),c=Vr);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Vr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),tl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),nl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),il.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),il.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(tl.calc(l),nl.calc(l),il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hc(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function ed(s,e){let t=1-s;return t*t*e}function td(s,e){return 2*(1-s)*s*e}function nd(s,e){return s*s*e}function Us(s,e,t,n){return ed(s,e)+td(s,t)+nd(s,n)}function id(s,e){let t=1-s;return t*t*t*e}function sd(s,e){let t=1-s;return 3*t*t*s*e}function rd(s,e){return 3*(1-s)*s*s*e}function ad(s,e){return s*s*s*e}function Fs(s,e,t,n,i){return id(s,e)+sd(s,t)+rd(s,n)+ad(s,i)}var $s=class extends qt{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(e,i.x,r.x,a.x,o.x),Fs(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends qt{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(e,i.x,r.x,a.x,o.x),Fs(e,i.y,r.y,a.y,o.y),Fs(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ks=class extends qt{constructor(e=new O,t=new O){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends qt{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends qt{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Us(e,i.x,r.x,a.x),Us(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends qt{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Us(e,i.x,r.x,a.x),Us(e,i.y,r.y,a.y),Us(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new O){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Hc(o,l.x,c.x,h.x,u.x),Hc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:oa,CubicBezierCurve:$s,CubicBezierCurve3:la,EllipseCurve:hs,LineCurve:Ks,LineCurve3:ca,QuadraticBezierCurve:Js,QuadraticBezierCurve3:ha,SplineCurve:Qs}),ua=class extends qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new hl[i.type]().fromJSON(i))}return this}},us=class extends ua{constructor(e){super(),this.type="Path",this.currentPoint=new O,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ks(this.currentPoint.clone(),new O(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Js(this.currentPoint.clone(),new O(e,t),new O(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new $s(this.currentPoint.clone(),new O(e,t),new O(n,i),new O(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new hs(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},en=class s extends Rt{constructor(e=[new O(0,-.5),new O(.5,0),new O(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=We(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new O,f=new D,g=new D,_=new D,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let b=n+M*h*i,v=Math.sin(b),w=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*w,a.push(u.x,u.y,u.z),d.x=M/t,d.y=T/(e.length-1),o.push(d.x,d.y);let P=l[3*T+0]*v,I=l[3*T+1],x=l[3*T+0]*w;c.push(P,I,x)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let v=b+M*e.length,w=v,T=v+e.length,P=v+e.length+1,I=v+1;r.push(w,T,I),r.push(P,I,T)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},tn=class s extends en{constructor(e=1,t=1,n=4,i=8){let r=new us;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},ds=class s extends Rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new O;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class s extends Rt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function M(){let v=new D,w=new D,T=0,P=(t-e)/n;for(let I=0;I<=r;I++){let x=[],y=I/r,A=y*(t-e)+e;for(let L=0;L<=i;L++){let U=L/i,k=U*l+o,q=Math.sin(k),H=Math.cos(k);w.x=A*q,w.y=-y*n+m,w.z=A*H,u.push(w.x,w.y,w.z),v.set(q,P,H).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-y),x.push(g++)}_.push(x)}for(let I=0;I<i;I++)for(let x=0;x<r;x++){let y=_[x][I],A=_[x+1][I],L=_[x+1][I+1],U=_[x][I+1];(e>0||x!==0)&&(h.push(y,A,U),T+=3),(t>0||x!==r-1)&&(h.push(A,L,U),T+=3)}c.addGroup(p,T,0),p+=T}function b(v){let w=g,T=new O,P=new D,I=0,x=v===!0?e:t,y=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let A=g;for(let L=0;L<=i;L++){let k=L/i*l+o,q=Math.cos(k),H=Math.sin(k);P.x=x*H,P.y=m*y,P.z=x*q,u.push(P.x,P.y,P.z),d.push(0,y,0),T.x=q*.5+.5,T.y=H*.5*y+.5,f.push(T.x,T.y),g++}for(let L=0;L<i;L++){let U=w+L,k=A+L;v===!0?h.push(k,k+1,U):h.push(k+1,k,U),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fs=class extends us{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new us().fromJSON(i))}return this}},ul=class{static triangulate(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,a=zh(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(i&&(a=ud(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let _=n;_<r;_+=n)d=e[_],f=e[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return js(a,o,n,l,c,g,0),o}};function zh(s,e,t,n,i){let r,a;if(i===Sd(s,e,t,n)>0)for(r=e;r<t;r+=n)a=Gc(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=Gc(r,s[r],s[r+1],a);return a&&mo(a,a.next)&&(tr(a),a=a.next),a}function Ti(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(mo(t,t.next)||dt(t.prev,t,t.next)===0)){if(tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(s,e,t,n,i,r,a){if(!s)return;!a&&r&&gd(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?ld(s,n,i,r):od(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),tr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=cd(Ti(s),e,t),js(s,e,t,n,i,r,2)):a===2&&hd(s,e,t,n,i,r):js(Ti(s),e,t,n,i,r,1);break}}}function od(s){let e=s.prev,t=s,n=s.next;if(dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ts(i,o,r,l,a,c,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ld(s,e,t,n){let i=s.prev,r=s,a=s.next;if(dt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=dl(f,g,e,t,n),M=dl(_,m,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&ts(o,h,l,u,c,d,b.x,b.y)&&dt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&ts(o,h,l,u,c,d,v.x,v.y)&&dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&ts(o,h,l,u,c,d,b.x,b.y)&&dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&ts(o,h,l,u,c,d,v.x,v.y)&&dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function cd(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!mo(i,r)&&Hh(i,n,n.next,r)&&er(i,r)&&er(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),tr(n),tr(n.next),n=s=r),n=n.next}while(n!==s);return Ti(n)}function hd(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xd(a,o)){let l=Gh(a,o);a=Ti(a,a.next),l=Ti(l,l.next),js(a,e,t,n,i,r,0),js(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ud(s,e,t,n){let i=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=zh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(yd(c));for(i.sort(dd),r=0;r<i.length;r++)t=fd(i[r],t);return t}function dd(s,e){return s.x-e.x}function fd(s,e){let t=pd(s,e);if(!t)return e;let n=Gh(t,s);return Ti(n,n.next),Ti(t,t.next)}function pd(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&ts(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),er(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&md(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function md(s,e){return dt(s.prev,s,e.prev)<0&&dt(e.next,s,s.next)<0}function gd(s,e,t,n){let i=s;do i.z===0&&(i.z=dl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_d(i)}function _d(s){let e,t,n,i,r,a,o,l,c=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(a>1);return s}function dl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function yd(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ts(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function xd(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vd(s,e)&&(er(s,e)&&er(e,s)&&Md(s,e)&&(dt(s.prev,s,e.prev)||dt(s,e.prev,e))||mo(s,e)&&dt(s.prev,s,s.next)>0&&dt(e.prev,e,e.next)>0)}function dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function mo(s,e){return s.x===e.x&&s.y===e.y}function Hh(s,e,t,n){let i=Xr(dt(s,e,t)),r=Xr(dt(s,e,n)),a=Xr(dt(t,n,s)),o=Xr(dt(t,n,e));return!!(i!==r&&a!==o||i===0&&Wr(s,t,e)||r===0&&Wr(s,n,e)||a===0&&Wr(t,s,n)||o===0&&Wr(t,e,n))}function Wr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Xr(s){return s>0?1:s<0?-1:0}function vd(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Hh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function er(s,e){return dt(s.prev,s,s.next)<0?dt(s,e,s.next)>=0&&dt(s,s.prev,e)>=0:dt(s,e,s.prev)<0||dt(s,s.next,e)<0}function Md(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Gh(s,e){let t=new fl(s.i,s.x,s.y),n=new fl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gc(s,e,t,n){let i=new fl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function tr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sd(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var is=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Vc(e),Wc(n,e);let a=e.length;t.forEach(Vc);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Wc(n,t[l]);let o=ul.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vc(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Wc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var nr=class s extends Rt{constructor(e=new fs([new O(.5,.5),new O(-.5,.5),new O(-.5,-.5),new O(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:bd,b,v=!1,w,T,P,I;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,w=p.computeFrenetFrames(h,!1),T=new D,P=new D,I=new D),d||(m=0,f=0,g=0,_=0);let x=o.extractPoints(c),y=x.shape,A=x.holes;if(!is.isClockWise(y)){y=y.reverse();for(let J=0,K=A.length;J<K;J++){let C=A[J];is.isClockWise(C)&&(A[J]=C.reverse())}}let U=is.triangulateShape(y,A),k=y;for(let J=0,K=A.length;J<K;J++){let C=A[J];y=y.concat(C)}function q(J,K,C){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(K,C)}let H=y.length,te=U.length;function W(J,K,C){let Re,ie,Se,le=J.x-K.x,De=J.y-K.y,ge=C.x-J.x,R=C.y-J.y,S=le*le+De*De,z=le*R-De*ge;if(Math.abs(z)>Number.EPSILON){let Z=Math.sqrt(S),j=Math.sqrt(ge*ge+R*R),$=K.x-De/Z,Ae=K.y+le/Z,ue=C.x-R/j,Me=C.y+ge/j,Xe=((ue-$)*R-(Me-Ae)*ge)/(le*R-De*ge);Re=$+le*Xe-J.x,ie=Ae+De*Xe-J.y;let re=Re*Re+ie*ie;if(re<=2)return new O(Re,ie);Se=Math.sqrt(re/2)}else{let Z=!1;le>Number.EPSILON?ge>Number.EPSILON&&(Z=!0):le<-Number.EPSILON?ge<-Number.EPSILON&&(Z=!0):Math.sign(De)===Math.sign(R)&&(Z=!0),Z?(Re=-De,ie=le,Se=Math.sqrt(S)):(Re=le,ie=De,Se=Math.sqrt(S/2))}return new O(Re/Se,ie/Se)}let ce=[];for(let J=0,K=k.length,C=K-1,Re=J+1;J<K;J++,C++,Re++)C===K&&(C=0),Re===K&&(Re=0),ce[J]=W(k[J],k[C],k[Re]);let de=[],xe,Fe=ce.concat();for(let J=0,K=A.length;J<K;J++){let C=A[J];xe=[];for(let Re=0,ie=C.length,Se=ie-1,le=Re+1;Re<ie;Re++,Se++,le++)Se===ie&&(Se=0),le===ie&&(le=0),xe[Re]=W(C[Re],C[Se],C[le]);de.push(xe),Fe=Fe.concat(xe)}for(let J=0;J<m;J++){let K=J/m,C=f*Math.cos(K*Math.PI/2),Re=g*Math.sin(K*Math.PI/2)+_;for(let ie=0,Se=k.length;ie<Se;ie++){let le=q(k[ie],ce[ie],Re);oe(le.x,le.y,-C)}for(let ie=0,Se=A.length;ie<Se;ie++){let le=A[ie];xe=de[ie];for(let De=0,ge=le.length;De<ge;De++){let R=q(le[De],xe[De],Re);oe(R.x,R.y,-C)}}}let Ze=g+_;for(let J=0;J<H;J++){let K=d?q(y[J],Fe[J],Ze):y[J];v?(P.copy(w.normals[0]).multiplyScalar(K.x),T.copy(w.binormals[0]).multiplyScalar(K.y),I.copy(b[0]).add(P).add(T),oe(I.x,I.y,I.z)):oe(K.x,K.y,0)}for(let J=1;J<=h;J++)for(let K=0;K<H;K++){let C=d?q(y[K],Fe[K],Ze):y[K];v?(P.copy(w.normals[J]).multiplyScalar(C.x),T.copy(w.binormals[J]).multiplyScalar(C.y),I.copy(b[J]).add(P).add(T),oe(I.x,I.y,I.z)):oe(C.x,C.y,u/h*J)}for(let J=m-1;J>=0;J--){let K=J/m,C=f*Math.cos(K*Math.PI/2),Re=g*Math.sin(K*Math.PI/2)+_;for(let ie=0,Se=k.length;ie<Se;ie++){let le=q(k[ie],ce[ie],Re);oe(le.x,le.y,u+C)}for(let ie=0,Se=A.length;ie<Se;ie++){let le=A[ie];xe=de[ie];for(let De=0,ge=le.length;De<ge;De++){let R=q(le[De],xe[De],Re);v?oe(R.x,R.y+b[h-1].y,b[h-1].x+C):oe(R.x,R.y,u+C)}}}Y(),ae();function Y(){let J=i.length/3;if(d){let K=0,C=H*K;for(let Re=0;Re<te;Re++){let ie=U[Re];Ce(ie[2]+C,ie[1]+C,ie[0]+C)}K=h+m*2,C=H*K;for(let Re=0;Re<te;Re++){let ie=U[Re];Ce(ie[0]+C,ie[1]+C,ie[2]+C)}}else{for(let K=0;K<te;K++){let C=U[K];Ce(C[2],C[1],C[0])}for(let K=0;K<te;K++){let C=U[K];Ce(C[0]+H*h,C[1]+H*h,C[2]+H*h)}}n.addGroup(J,i.length/3-J,0)}function ae(){let J=i.length/3,K=0;ve(k,K),K+=k.length;for(let C=0,Re=A.length;C<Re;C++){let ie=A[C];ve(ie,K),K+=ie.length}n.addGroup(J,i.length/3-J,1)}function ve(J,K){let C=J.length;for(;--C>=0;){let Re=C,ie=C-1;ie<0&&(ie=J.length-1);for(let Se=0,le=h+m*2;Se<le;Se++){let De=H*Se,ge=H*(Se+1),R=K+Re+De,S=K+ie+De,z=K+ie+ge,Z=K+Re+ge;qe(R,S,z,Z)}}}function oe(J,K,C){l.push(J),l.push(K),l.push(C)}function Ce(J,K,C){ne(J),ne(K),ne(C);let Re=i.length/3,ie=M.generateTopUV(n,i,Re-3,Re-2,Re-1);fe(ie[0]),fe(ie[1]),fe(ie[2])}function qe(J,K,C,Re){ne(J),ne(K),ne(Re),ne(K),ne(C),ne(Re);let ie=i.length/3,Se=M.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);fe(Se[0]),fe(Se[1]),fe(Se[3]),fe(Se[1]),fe(Se[2]),fe(Se[3])}function ne(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function fe(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ed(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new hl[i.type]().fromJSON(i)),new s(n,e.options)}},bd={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new O(r,a),new O(o,l),new O(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new O(a,1-l),new O(c,1-u),new O(d,1-g),new O(_,1-p)]:[new O(o,1-l),new O(h,1-u),new O(f,1-g),new O(m,1-p)]}};function Ed(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vn=class s extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let b=0;b<c;b++){let v=b*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),T=M+1+c*p;f.push(b,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mn=class s extends Rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(i+T*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+T*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=h[p][M+1],v=h[p][M],w=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(b,v,T),(p!==n-1||l<Math.PI)&&f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class s extends Rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;a.push(_,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pe=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new O(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var da=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Td(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pa=class extends wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=e,o=2*t-n;break;case ll:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,l=2*n-t;break;case ll:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+M*a[c+w]+b*a[l+w]+v*a[u+w];return r}},ma=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ga=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Yr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Td(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Jr;var ei=class extends nn{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ns;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends nn{};_a.prototype.ValueTypeName="color";var ya=class extends nn{};ya.prototype.ValueTypeName="number";var xa=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ir=class extends nn{InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends nn{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Ns;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends nn{};va.prototype.ValueTypeName="vector";var Ma=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Vh=new Ma,Sa=class{constructor(e){this.manager=e!==void 0?e:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ps=class extends Ai{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sl=new ct,Xc=new D,qc=new D,sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new O(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new O(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=class extends sr{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ms=class extends Ai{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yc=new ct,Ds=new D,rl=new D,ml=class extends sr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new O(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ds),rl.copy(n.position),rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rl),n.updateMatrixWorld(),i.makeTranslation(-Ds.x,-Ds.y,-Ds.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc)}},ni=class extends Ai{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ml}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rr=class extends Xs{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gl=class extends sr{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends Ai{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ba=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var zl="\\[\\]\\.:\\/",wd=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",Ad="[^"+zl.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Cd=/(WCOD+)?/.source.replace("WCOD",Ad),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Ld=new RegExp("^"+Rd+Cd+Pd+Id+"$"),Dd=["material","materials","bones","map"],_l=class{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(e){let t=Ld.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=_l;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fg=new Float32Array(1);function Gl(s,e,t,n){let i=Ud(n);switch(t){case Al:return s*e;case Cl:return s*e;case Pl:return s*e*2;case Il:return s*e/i.components*i.byteLength;case ka:return s*e/i.components*i.byteLength;case Ll:return s*e*2/i.components*i.byteLength;case za:return s*e*2/i.components*i.byteLength;case Rl:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case Ha:return s*e*4/i.components*i.byteLength;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ur:case dr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Va:case Xa:return Math.max(s,16)*Math.max(e,8)/4;case Ga:case Wa:return Math.max(s,8)*Math.max(e,8)/2;case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case so:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fr:case co:case ho:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Dl:case uo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fo:case po:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ud(s){switch(s){case bn:case El:return{byteLength:1,components:1};case gs:case Tl:case _s:return{byteLength:2,components:1};case Ba:case Oa:return{byteLength:2,components:4};case si:case Na:case En:return{byteLength:4,components:1};case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function fu(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Nd(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,of=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Bd,alphahash_pars_fragment:Od,alphamap_fragment:kd,alphamap_pars_fragment:zd,alphatest_fragment:Hd,alphatest_pars_fragment:Gd,aomap_fragment:Vd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:Zd,bsdfs:$d,iridescence_fragment:Kd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:af,common:of,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:_f,envmap_pars_fragment:yf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Pf,envmap_vertex:vf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:bf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:wf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Rf,lights_pars_begin:Cf,lights_toon_fragment:If,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:Uf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Nf,lights_fragment_begin:Bf,lights_fragment_maps:Of,lights_fragment_end:kf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Vf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:qf,map_particle_pars_fragment:Yf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Kf,morphcolor_vertex:Jf,morphnormal_vertex:Qf,morphtarget_pars_vertex:jf,morphtarget_vertex:ep,normal_fragment_begin:tp,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:dp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:vp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:bp,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:wp,specularmap_fragment:Ap,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Pp,transmission_fragment:Ip,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Up,uv_vertex:Fp,worldpos_vertex:Np,background_vert:Bp,background_frag:Op,backgroundCube_vert:kp,backgroundCube_frag:zp,cube_vert:Hp,cube_frag:Gp,depth_vert:Vp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:$p,linedashed_frag:Kp,meshbasic_vert:Jp,meshbasic_frag:Qp,meshlambert_vert:jp,meshlambert_frag:em,meshmatcap_vert:tm,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:dm,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},he={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new O(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new O(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Tn={basic:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ut([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ut([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ut([he.points,he.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ut([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ut([he.common,he.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ut([he.sprite,he.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Ut([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Ut([he.lights,he.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Tn.physical={uniforms:Ut([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new O(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new O},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new O},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var go={r:0,b:0,g:0},Li=new fn,_m=new ct;function ym(s,e,t,n,i,r,a){let o=new He(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1,w=g(b);w===null?p(o,l):w&&w.isColor&&(p(w,1),v=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===or)?(h===void 0&&(h=new ee(new at(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ii(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(Li)),h.material.toneMapped=Ke.getTransfer(w.colorSpace)!==nt,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ee(new vn(2,2),new pn({name:"BackgroundMaterial",uniforms:Ii(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(w.colorSpace)!==nt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(go,Ol(s)),n.buffers.color.setClear(go.r,go.g,go.b,v,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m,dispose:M}}function xm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(y,A,L,U,k){let q=!1,H=u(U,L,A);r!==H&&(r=H,c(r.object)),q=f(y,U,L,k),q&&g(y,U,L,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(y,A,L,U),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,A,L){let U=L.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let q=k[A.id];q===void 0&&(q={},k[A.id]=q);let H=q[U];return H===void 0&&(H=d(l()),q[U]=H),H}function d(y){let A=[],L=[],U=[];for(let k=0;k<t;k++)A[k]=0,L[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,A,L,U){let k=r.attributes,q=A.attributes,H=0,te=L.getAttributes();for(let W in te)if(te[W].location>=0){let de=k[W],xe=q[W];if(xe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),de===void 0||de.attribute!==xe||xe&&de.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(y,A,L,U){let k={},q=A.attributes,H=0,te=L.getAttributes();for(let W in te)if(te[W].location>=0){let de=q[W];de===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));let xe={};xe.attribute=de,de&&de.data&&(xe.data=de.data),k[W]=xe,H++}r.attributes=k,r.attributesNum=H,r.index=U}function _(){let y=r.newAttributes;for(let A=0,L=y.length;A<L;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){let L=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;L[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),k[y]!==A&&(s.vertexAttribDivisor(y,A),k[y]=A)}function M(){let y=r.newAttributes,A=r.enabledAttributes;for(let L=0,U=A.length;L<U;L++)A[L]!==y[L]&&(s.disableVertexAttribArray(L),A[L]=0)}function b(y,A,L,U,k,q,H){H===!0?s.vertexAttribIPointer(y,A,L,k,q):s.vertexAttribPointer(y,A,L,U,k,q)}function v(y,A,L,U){_();let k=U.attributes,q=L.getAttributes(),H=A.defaultAttributeValues;for(let te in q){let W=q[te];if(W.location>=0){let ce=k[te];if(ce===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){let de=ce.normalized,xe=ce.itemSize,Fe=e.get(ce);if(Fe===void 0)continue;let Ze=Fe.buffer,Y=Fe.type,ae=Fe.bytesPerElement,ve=Y===s.INT||Y===s.UNSIGNED_INT||ce.gpuType===Na;if(ce.isInterleavedBufferAttribute){let oe=ce.data,Ce=oe.stride,qe=ce.offset;if(oe.isInstancedInterleavedBuffer){for(let ne=0;ne<W.locationSize;ne++)p(W.location+ne,oe.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ne=0;ne<W.locationSize;ne++)m(W.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Ze);for(let ne=0;ne<W.locationSize;ne++)b(W.location+ne,xe/W.locationSize,Y,de,Ce*ae,(qe+xe/W.locationSize*ne)*ae,ve)}else{if(ce.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)p(W.location+oe,ce.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe);s.bindBuffer(s.ARRAY_BUFFER,Ze);for(let oe=0;oe<W.locationSize;oe++)b(W.location+oe,xe/W.locationSize,Y,de,xe*ae,xe/W.locationSize*oe*ae,ve)}}else if(H!==void 0){let de=H[te];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(W.location,de);break;case 3:s.vertexAttrib3fv(W.location,de);break;case 4:s.vertexAttrib4fv(W.location,de);break;default:s.vertexAttrib1fv(W.location,de)}}}}M()}function w(){I();for(let y in n){let A=n[y];for(let L in A){let U=A[L];for(let k in U)h(U[k].object),delete U[k];delete A[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let L in A){let U=A[L];for(let k in U)h(U[k].object),delete U[k];delete A[L]}delete n[y.id]}function P(y){for(let A in n){let L=n[A];if(L[y.id]===void 0)continue;let U=L[y.id];for(let k in U)h(U[k].object),delete U[k];delete L[y.id]}}function I(){x(),a=!0,r!==i&&(r=i,c(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function vm(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==sn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let I=P===_s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==bn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==En&&!I)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function Sm(s){let e=this,t=null,n=0,i=!1,r=!1,a=new gn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,v=p.clippingState||null;l.value=v,v=h(g,d,b,f);for(let w=0;w!==b;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function bm(s){let e=new WeakMap;function t(a,o){return o===Da?a.mapping=Ri:o===Ua&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Da||o===Ua)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sa(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xs=4,Wh=[.125,.215,.35,.446,.526,.582],Fi=20,Vl=new rr,Xh=new He,Wl=null,Xl=0,ql=0,Yl=!1,Ui=(1+Math.sqrt(5))/2,ys=1/Ui,qh=[new D(-Ui,ys,0),new D(Ui,ys,0),new D(-ys,0,Ui),new D(ys,0,Ui),new D(0,Ui,-ys),new D(0,Ui,ys),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Em=new D,Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Em}=r;Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=Yl,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:_s,format:sn,colorSpace:Mi,depthBuffer:!1},i=Yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(r)),this._blurMaterial=wm(r,e,t)}return i}_compileMaterial(e){let t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,n,i,r){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xh),u.toneMapping=Gn,u.autoClear=!1;let g=new yt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),_=new ee(new at,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Xh),m=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):b===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let v=this._cubeSize;_o(i,b*v,M>2?v:0,v,v),u.setRenderTarget(i),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ri||e.mapping===Ci;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;_o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Vl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qh[(i-r-1)%qh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ee(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let p=[],M=0;for(let P=0;P<Fi;++P){let I=P/_,x=Math.exp(-I*I/2);p.push(x),P===0?M+=x:P<m&&(M+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[i],w=3*v*(i>b-xs?i-b+xs:0),T=4*(this._cubeSize-v);_o(t,w,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Vl)}};function Tm(s){let e=[],t=[],n=[],i=s,r=s-xs+1+Wh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-xs?l=Wh[a-s+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,I=T>2?0:-1,x=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];M.set(x,_*g*T),b.set(d,m*g*T);let y=[T,T,T,T,T,T];v.set(y,p*g*T)}let w=new Rt;w.setAttribute("position",new bt(M,_)),w.setAttribute("uv",new bt(b,m)),w.setAttribute("faceIndex",new bt(v,p)),e.push(w),i>xs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yh(s,e,t){let n=new xn(s,e,t);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function wm(s,e,t){let n=new Float32Array(Fi),i=new D(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Zh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function $h(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Am(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Da||l===Ua,h=l===Ri||l===Ci;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ms(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ms(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Rm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ri("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cm(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let b=0,v=M.length;b<v;b+=3){let w=M[b+0],T=M[b+1],P=M[b+2];d.push(w,T,T,P,P,w)}}else if(g!==void 0){let M=g.array;_=g.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let w=b+0,T=b+1,P=b+2;d.push(w,T,T,P,P,w)}}else return;let m=new(Bl(d)?Ws:Vs)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Pm(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Im(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Lm(s,e,t){let n=new WeakMap,i=new tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*w*4*u),P=new Hs(T,v,w,u);P.type=En,P.needsUpdate=!0;let I=b*4;for(let y=0;y<u;y++){let A=m[y],L=p[y],U=M[y],k=v*w*4*y;for(let q=0;q<A.count;q++){let H=q*I;f===!0&&(i.fromBufferAttribute(A,q),T[k+H+0]=i.x,T[k+H+1]=i.y,T[k+H+2]=i.z,T[k+H+3]=0),g===!0&&(i.fromBufferAttribute(L,q),T[k+H+4]=i.x,T[k+H+5]=i.y,T[k+H+6]=i.z,T[k+H+7]=0),_===!0&&(i.fromBufferAttribute(U,q),T[k+H+8]=i.x,T[k+H+9]=i.y,T[k+H+10]=i.z,T[k+H+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new O(v,w)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Dm(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var pu=new Ht,Kh=new Zs(1,1),mu=new Hs,gu=new ta,_u=new qs,Jh=[],Qh=[],jh=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);function Ss(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Jh[i];if(r===void 0&&(r=new Float32Array(i),Jh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Et(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Tt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function vo(s,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Um(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Fm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2fv(this.addr,e),Tt(t,e)}}function Nm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;s.uniform3fv(this.addr,e),Tt(t,e)}}function Bm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4fv(this.addr,e),Tt(t,e)}}function Om(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;tu.set(n),s.uniformMatrix2fv(this.addr,!1,tu),Tt(t,n)}}function km(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;eu.set(n),s.uniformMatrix3fv(this.addr,!1,eu),Tt(t,n)}}function zm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;jh.set(n),s.uniformMatrix4fv(this.addr,!1,jh),Tt(t,n)}}function Hm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2iv(this.addr,e),Tt(t,e)}}function Vm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3iv(this.addr,e),Tt(t,e)}}function Wm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4iv(this.addr,e),Tt(t,e)}}function Xm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2uiv(this.addr,e),Tt(t,e)}}function Ym(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3uiv(this.addr,e),Tt(t,e)}}function Zm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4uiv(this.addr,e),Tt(t,e)}}function $m(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Kh.compareFunction=Fl,r=Kh):r=pu,t.setTexture2D(e||r,i)}function Km(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gu,i)}function Jm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||_u,i)}function Qm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mu,i)}function jm(s){switch(s){case 5126:return Um;case 35664:return Fm;case 35665:return Nm;case 35666:return Bm;case 35674:return Om;case 35675:return km;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function e0(s,e){s.uniform1fv(this.addr,e)}function t0(s,e){let t=Ss(e,this.size,2);s.uniform2fv(this.addr,t)}function n0(s,e){let t=Ss(e,this.size,3);s.uniform3fv(this.addr,t)}function i0(s,e){let t=Ss(e,this.size,4);s.uniform4fv(this.addr,t)}function s0(s,e){let t=Ss(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function r0(s,e){let t=Ss(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function a0(s,e){let t=Ss(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function o0(s,e){s.uniform1iv(this.addr,e)}function l0(s,e){s.uniform2iv(this.addr,e)}function c0(s,e){s.uniform3iv(this.addr,e)}function h0(s,e){s.uniform4iv(this.addr,e)}function u0(s,e){s.uniform1uiv(this.addr,e)}function d0(s,e){s.uniform2uiv(this.addr,e)}function f0(s,e){s.uniform3uiv(this.addr,e)}function p0(s,e){s.uniform4uiv(this.addr,e)}function m0(s,e,t){let n=this.cache,i=e.length,r=vo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||pu,r[a])}function g0(s,e,t){let n=this.cache,i=e.length,r=vo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||gu,r[a])}function _0(s,e,t){let n=this.cache,i=e.length,r=vo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||_u,r[a])}function y0(s,e,t){let n=this.cache,i=e.length,r=vo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||mu,r[a])}function x0(s){switch(s){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return y0}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x0(t.type)}},Jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function nu(s,e){s.seq.push(e),s.map[e.id]=e}function v0(s,e,t){let n=s.name,i=n.length;for(Zl.lastIndex=0;;){let r=Zl.exec(n),a=Zl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){nu(t,c===void 0?new $l(o,s,e):new Kl(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Jl(o),nu(t,u)),t=u}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);v0(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function iu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var M0=37297,S0=0;function b0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var su=new ke;function E0(s){Ke._getMatrix(su,Ke.workingColorSpace,s);let e=`mat3( ${su.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Bs:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ru(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+b0(s.getShaderSource(e),a)}else return i}function T0(s,e){let t=E0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w0(s,e){let t;switch(e){case gh:t="Linear";break;case _h:t="Reinhard";break;case yh:t="Cineon";break;case La:t="ACESFilmic";break;case vh:t="AgX";break;case Mh:t="Neutral";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yo=new D;function A0(){Ke.getLuminanceCoefficients(yo);let s=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function C0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function pr(s){return s!==""}function au(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ou(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(s){return s.replace(I0,D0)}var L0=new Map;function D0(s,e){let t=Ve[e];if(t===void 0){let n=L0.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(s){return s.replace(U0,F0)}function F0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function N0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ea?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function B0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ri:case Ci:e="ENVMAP_TYPE_CUBE";break;case or:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ci:e="ENVMAP_MODE_REFRACTION";break}return e}function k0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sl:e="ENVMAP_BLENDING_MULTIPLY";break;case ph:e="ENVMAP_BLENDING_MIX";break;case mh:e="ENVMAP_BLENDING_ADD";break}return e}function z0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H0(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=N0(t),c=B0(t),h=O0(t),u=k0(t),d=z0(t),f=R0(t),g=C0(r),_=i.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(m=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Gn?w0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,T0("linearToOutputTexel",t.outputColorSpace),A0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),a=Ql(a),a=au(a,t),a=ou(a,t),o=Ql(o),o=au(o,t),o=ou(o,t),a=lu(a),o=lu(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,v=M+p+o,w=iu(i,i.VERTEX_SHADER,b),T=iu(i,i.FRAGMENT_SHADER,v);i.attachShader(_,w),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(A){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(w).trim(),k=i.getShaderInfoLog(T).trim(),q=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,T);else{let te=ru(i,w,"vertex"),W=ru(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+te+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||k==="")&&(H=!1);H&&(A.diagnostics={runnable:q,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(w),i.deleteShader(T),I=new vs(i,_),x=P0(i,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,M0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var G0=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=G0++,this.code=e,this.usedTimes=0}};function V0(s,e,t,n,i,r,a){let o=new Gs,l=new jl,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,A,L,U){let k=L.fog,q=U.geometry,H=x.isMeshStandardMaterial?L.environment:null,te=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),W=te&&te.mapping===or?te.image.height:null,ce=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=de!==void 0?de.length:0,Fe=0;q.morphAttributes.position!==void 0&&(Fe=1),q.morphAttributes.normal!==void 0&&(Fe=2),q.morphAttributes.color!==void 0&&(Fe=3);let Ze,Y,ae,ve;if(ce){let et=Tn[ce];Ze=et.vertexShader,Y=et.fragmentShader}else Ze=x.vertexShader,Y=x.fragmentShader,l.update(x),ae=l.getVertexShaderID(x),ve=l.getFragmentShaderID(x);let oe=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),qe=U.isInstancedMesh===!0,ne=U.isBatchedMesh===!0,fe=!!x.map,J=!!x.matcap,K=!!te,C=!!x.aoMap,Re=!!x.lightMap,ie=!!x.bumpMap,Se=!!x.normalMap,le=!!x.displacementMap,De=!!x.emissiveMap,ge=!!x.metalnessMap,R=!!x.roughnessMap,S=x.anisotropy>0,z=x.clearcoat>0,Z=x.dispersion>0,j=x.iridescence>0,$=x.sheen>0,Ae=x.transmission>0,ue=S&&!!x.anisotropyMap,Me=z&&!!x.clearcoatMap,Xe=z&&!!x.clearcoatNormalMap,re=z&&!!x.clearcoatRoughnessMap,Ee=j&&!!x.iridescenceMap,Ue=j&&!!x.iridescenceThicknessMap,Ne=$&&!!x.sheenColorMap,Te=$&&!!x.sheenRoughnessMap,Ye=!!x.specularMap,Ge=!!x.specularColorMap,rt=!!x.specularIntensityMap,F=Ae&&!!x.transmissionMap,pe=Ae&&!!x.thicknessMap,X=!!x.gradientMap,Q=!!x.alphaMap,ye=x.alphaTest>0,_e=!!x.alphaHash,ze=!!x.extensions,ft=Gn;x.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ft=s.toneMapping);let It={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Ze,fragmentShader:Y,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ne,batchingColor:ne&&U._colorsTexture!==null,instancing:qe,instancingColor:qe&&U.instanceColor!==null,instancingMorph:qe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Mi,alphaToCoverage:!!x.alphaToCoverage,map:fe,matcap:J,envMap:K,envMapMode:K&&te.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:Re,bumpMap:ie,normalMap:Se,displacementMap:d&&le,emissiveMap:De,normalMapObjectSpace:Se&&x.normalMapType===Th,normalMapTangentSpace:Se&&x.normalMapType===Ul,metalnessMap:ge,roughnessMap:R,anisotropy:S,anisotropyMap:ue,clearcoat:z,clearcoatMap:Me,clearcoatNormalMap:Xe,clearcoatRoughnessMap:re,dispersion:Z,iridescence:j,iridescenceMap:Ee,iridescenceThicknessMap:Ue,sheen:$,sheenColorMap:Ne,sheenRoughnessMap:Te,specularMap:Ye,specularColorMap:Ge,specularIntensityMap:rt,transmission:Ae,transmissionMap:F,thicknessMap:pe,gradientMap:X,opaque:x.transparent===!1&&x.blending===_i&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:ye,alphaHash:_e,combine:x.combine,mapUv:fe&&_(x.map.channel),aoMapUv:C&&_(x.aoMap.channel),lightMapUv:Re&&_(x.lightMap.channel),bumpMapUv:ie&&_(x.bumpMap.channel),normalMapUv:Se&&_(x.normalMap.channel),displacementMapUv:le&&_(x.displacementMap.channel),emissiveMapUv:De&&_(x.emissiveMap.channel),metalnessMapUv:ge&&_(x.metalnessMap.channel),roughnessMapUv:R&&_(x.roughnessMap.channel),anisotropyMapUv:ue&&_(x.anisotropyMap.channel),clearcoatMapUv:Me&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(x.sheenRoughnessMap.channel),specularMapUv:Ye&&_(x.specularMap.channel),specularColorMapUv:Ge&&_(x.specularColorMap.channel),specularIntensityMapUv:rt&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:pe&&_(x.thicknessMap.channel),alphaMapUv:Q&&_(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Se||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(fe||Q),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:fe&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===nt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===Bt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(M(y,x),b(y,x),y.push(s.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function b(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)}function v(x){let y=g[x.type],A;if(y){let L=Tn[y];A=Oh.clone(L.uniforms)}else A=x.uniforms;return A}function w(x,y){let A;for(let L=0,U=h.length;L<U;L++){let k=h[L];if(k.cacheKey===y){A=k,++A.usedTimes;break}}return A===void 0&&(A=new H0(s,y,x,r),h.push(A)),A}function T(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function P(x){l.remove(x)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:I}}function W0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function X0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function uu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||X0),n.length>1&&n.sort(d||hu),i.length>1&&i.sort(d||hu)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function q0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new uu,s.set(n,[a])):i>=r.length?(a=new uu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Y0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Z0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $0=0;function K0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function J0(s){let e=new Y0,t=Z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new ct,a=new ct;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,b=0,v=0,w=0,T=0,P=0;c.sort(K0);for(let x=0,y=c.length;x<y;x++){let A=c[x],L=A.color,U=A.intensity,k=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],U);P++}else if(A.isDirectionalLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let te=A.shadow,W=t.get(A);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=A.shadow.matrix,M++}n.directional[f]=H,f++}else if(A.isSpotLight){let H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(L).multiplyScalar(U),H.distance=k,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[_]=H;let te=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,te.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=te.matrix,A.castShadow){let W=t.get(A);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=q,v++}_++}else if(A.isRectAreaLight){let H=e.get(A);H.color.copy(L).multiplyScalar(U),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=H,m++}else if(A.isPointLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let te=A.shadow,W=t.get(A);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,W.shadowCameraNear=te.camera.near,W.shadowCameraFar=te.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=H,g++}else if(A.isHemisphereLight){let H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(U),H.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==w||I.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=w,I.numLightProbes=P,n.version=$0++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function du(s){let e=new J0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Q0(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new du(s),e.set(i,[o])):r>=a.length?(o=new du(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tg(s,e,t){let n=new cs,i=new O,r=new O,a=new tt,o=new da({depthPacking:Eh}),l=new fa,c={},h=t.maxTextureSize,u={[Bn]:Bt,[Bt]:Bn,[Yt]:Yt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new O},radius:{value:4}},vertexShader:j0,fragmentShader:eg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let p=this.type;this.render=function(T,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let x=s.getRenderTarget(),y=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Hn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==Sn&&this.type===Sn,k=p===Sn&&this.type!==Sn;for(let q=0,H=T.length;q<H;q++){let te=T[q],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ce=W.getFrameExtents();if(i.multiply(ce),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||U===!0||k===!0){let xe=this.type!==Sn?{minFilter:jt,magFilter:jt}:{};W.map!==null&&W.map.dispose(),W.map=new xn(i.x,i.y,xe),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let de=W.getViewportCount();for(let xe=0;xe<de;xe++){let Fe=W.getViewport(xe);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),L.viewport(a),W.updateMatrices(te,xe),n=W.getFrustum(),v(P,I,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===Sn&&M(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(x,y,A)};function M(T,P){let I=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(P,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(P,null,I,f,_,null)}function b(T,P,I,x){let y=null,A=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)y=A;else if(y=I.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let L=y.uuid,U=P.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let q=k[U];q===void 0&&(q=y.clone(),k[U]=q,P.addEventListener("dispose",w)),y=q}if(y.visible=P.visible,y.wireframe=P.wireframe,x===Sn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=s.properties.get(y);L.light=I}return y}function v(T,P,I,x,y){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Sn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let U=e.update(T),k=T.material;if(Array.isArray(k)){let q=U.groups;for(let H=0,te=q.length;H<te;H++){let W=q[H],ce=k[W.materialIndex];if(ce&&ce.visible){let de=b(T,ce,x,y);T.onBeforeShadow(s,T,P,I,U,de,W),s.renderBufferDirect(I,null,U,de,T,W),T.onAfterShadow(s,T,P,I,U,de,W)}}}else if(k.visible){let q=b(T,k,x,y);T.onBeforeShadow(s,T,P,I,U,q,null),s.renderBufferDirect(I,null,U,q,T,null),T.onAfterShadow(s,T,P,I,U,q,null)}}let L=T.children;for(let U=0,k=L.length;U<k;U++)v(L[U],P,I,x,y)}function w(T){T.target.removeEventListener("dispose",w);for(let I in c){let x=c[I],y=T.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var ng={[Ta]:wa,[Aa]:Pa,[Ra]:Ia,[yi]:Ca,[wa]:Ta,[Pa]:Aa,[Ia]:Ra,[Ca]:yi};function ig(s,e){function t(){let F=!1,pe=new tt,X=null,Q=new tt(0,0,0,0);return{setMask:function(ye){X!==ye&&!F&&(s.colorMask(ye,ye,ye,ye),X=ye)},setLocked:function(ye){F=ye},setClear:function(ye,_e,ze,ft,It){It===!0&&(ye*=ft,_e*=ft,ze*=ft),pe.set(ye,_e,ze,ft),Q.equals(pe)===!1&&(s.clearColor(ye,_e,ze,ft),Q.copy(pe))},reset:function(){F=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,pe=!1,X=null,Q=null,ye=null;return{setReversed:function(_e){if(pe!==_e){let ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let ft=ye;ye=null,this.setClear(ft)}pe=_e},getReversed:function(){return pe},setTest:function(_e){_e?oe(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(_e){X!==_e&&!F&&(s.depthMask(_e),X=_e)},setFunc:function(_e){if(pe&&(_e=ng[_e]),Q!==_e){switch(_e){case Ta:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Aa:s.depthFunc(s.LESS);break;case yi:s.depthFunc(s.LEQUAL);break;case Ra:s.depthFunc(s.EQUAL);break;case Ca:s.depthFunc(s.GEQUAL);break;case Pa:s.depthFunc(s.GREATER);break;case Ia:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=_e}},setLocked:function(_e){F=_e},setClear:function(_e){ye!==_e&&(pe&&(_e=1-_e),s.clearDepth(_e),ye=_e)},reset:function(){F=!1,X=null,Q=null,ye=null,pe=!1}}}function i(){let F=!1,pe=null,X=null,Q=null,ye=null,_e=null,ze=null,ft=null,It=null;return{setTest:function(et){F||(et?oe(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(et){pe!==et&&!F&&(s.stencilMask(et),pe=et)},setFunc:function(et,rn,wn){(X!==et||Q!==rn||ye!==wn)&&(s.stencilFunc(et,rn,wn),X=et,Q=rn,ye=wn)},setOp:function(et,rn,wn){(_e!==et||ze!==rn||ft!==wn)&&(s.stencilOp(et,rn,wn),_e=et,ze=rn,ft=wn)},setLocked:function(et){F=et},setClear:function(et){It!==et&&(s.clearStencil(et),It=et)},reset:function(){F=!1,pe=null,X=null,Q=null,ye=null,_e=null,ze=null,ft=null,It=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,b=null,v=null,w=null,T=null,P=new He(0,0,0),I=0,x=!1,y=null,A=null,L=null,U=null,k=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=te>=2);let ce=null,de={},xe=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),Ze=new tt().fromArray(xe),Y=new tt().fromArray(Fe);function ae(F,pe,X,Q){let ye=new Uint8Array(4),_e=s.createTexture();s.bindTexture(F,_e),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<X;ze++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(pe+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return _e}let ve={};ve[s.TEXTURE_2D]=ae(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(s.DEPTH_TEST),a.setFunc(yi),ie(!1),Se(yl),oe(s.CULL_FACE),C(Hn);function oe(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Ce(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function qe(F,pe){return u[F]!==pe?(s.bindFramebuffer(F,pe),u[F]=pe,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pe),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function ne(F,pe){let X=f,Q=!1;if(F){X=d.get(pe),X===void 0&&(X=[],d.set(pe,X));let ye=F.textures;if(X.length!==ye.length||X[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,ze=ye.length;_e<ze;_e++)X[_e]=s.COLOR_ATTACHMENT0+_e;X.length=ye.length,Q=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Q=!0);Q&&s.drawBuffers(X)}function fe(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let J={[Jn]:s.FUNC_ADD,[Jc]:s.FUNC_SUBTRACT,[Qc]:s.FUNC_REVERSE_SUBTRACT};J[jc]=s.MIN,J[eh]=s.MAX;let K={[th]:s.ZERO,[nh]:s.ONE,[ih]:s.SRC_COLOR,[Zr]:s.SRC_ALPHA,[ch]:s.SRC_ALPHA_SATURATE,[oh]:s.DST_COLOR,[rh]:s.DST_ALPHA,[sh]:s.ONE_MINUS_SRC_COLOR,[$r]:s.ONE_MINUS_SRC_ALPHA,[lh]:s.ONE_MINUS_DST_COLOR,[ah]:s.ONE_MINUS_DST_ALPHA,[hh]:s.CONSTANT_COLOR,[uh]:s.ONE_MINUS_CONSTANT_COLOR,[dh]:s.CONSTANT_ALPHA,[fh]:s.ONE_MINUS_CONSTANT_ALPHA};function C(F,pe,X,Q,ye,_e,ze,ft,It,et){if(F===Hn){_===!0&&(Ce(s.BLEND),_=!1);return}if(_===!1&&(oe(s.BLEND),_=!0),F!==Kc){if(F!==m||et!==x){if((p!==Jn||v!==Jn)&&(s.blendEquation(s.FUNC_ADD),p=Jn,v=Jn),et)switch(F){case _i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pt:s.blendFunc(s.ONE,s.ONE);break;case vl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case vl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ml:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,b=null,w=null,T=null,P.set(0,0,0),I=0,m=F,x=et}return}ye=ye||pe,_e=_e||X,ze=ze||Q,(pe!==p||ye!==v)&&(s.blendEquationSeparate(J[pe],J[ye]),p=pe,v=ye),(X!==M||Q!==b||_e!==w||ze!==T)&&(s.blendFuncSeparate(K[X],K[Q],K[_e],K[ze]),M=X,b=Q,w=_e,T=ze),(ft.equals(P)===!1||It!==I)&&(s.blendColor(ft.r,ft.g,ft.b,It),P.copy(ft),I=It),m=F,x=!1}function Re(F,pe){F.side===Yt?Ce(s.CULL_FACE):oe(s.CULL_FACE);let X=F.side===Bt;pe&&(X=!X),ie(X),F.blending===_i&&F.transparent===!1?C(Hn):C(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Q=F.stencilWrite;o.setTest(Q),Q&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),De(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(F){y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),y=F)}function Se(F){F!==Zc?(oe(s.CULL_FACE),F!==A&&(F===yl?s.cullFace(s.BACK):F===$c?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),A=F}function le(F){F!==L&&(H&&s.lineWidth(F),L=F)}function De(F,pe,X){F?(oe(s.POLYGON_OFFSET_FILL),(U!==pe||k!==X)&&(s.polygonOffset(pe,X),U=pe,k=X)):Ce(s.POLYGON_OFFSET_FILL)}function ge(F){F?oe(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function R(F){F===void 0&&(F=s.TEXTURE0+q-1),ce!==F&&(s.activeTexture(F),ce=F)}function S(F,pe,X){X===void 0&&(ce===null?X=s.TEXTURE0+q-1:X=ce);let Q=de[X];Q===void 0&&(Q={type:void 0,texture:void 0},de[X]=Q),(Q.type!==F||Q.texture!==pe)&&(ce!==X&&(s.activeTexture(X),ce=X),s.bindTexture(F,pe||ve[F]),Q.type=F,Q.texture=pe)}function z(){let F=de[ce];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(F){Ze.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Ze.copy(F))}function Te(F){Y.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Ye(F,pe){let X=c.get(pe);X===void 0&&(X=new WeakMap,c.set(pe,X));let Q=X.get(F);Q===void 0&&(Q=s.getUniformBlockIndex(pe,F.name),X.set(F,Q))}function Ge(F,pe){let Q=c.get(pe).get(F);l.get(pe)!==Q&&(s.uniformBlockBinding(pe,Q,F.__bindingPointIndex),l.set(pe,Q))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,de={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,b=null,v=null,w=null,T=null,P=new He(0,0,0),I=0,x=!1,y=null,A=null,L=null,U=null,k=null,Ze.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:qe,drawBuffers:ne,useProgram:fe,setBlending:C,setMaterial:Re,setFlipSided:ie,setCullFace:Se,setLineWidth:le,setPolygonOffset:De,setScissorTest:ge,activeTexture:R,bindTexture:S,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:Ee,texImage3D:Ue,updateUBOMapping:Ye,uniformBlockBinding:Ge,texStorage2D:Xe,texStorage3D:re,texSubImage2D:$,texSubImage3D:Ae,compressedTexSubImage2D:ue,compressedTexSubImage3D:Me,scissor:Ne,viewport:Te,reset:rt}}function sg(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new O,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):zs("canvas")}function _(R,S,z){let Z=1,j=ge(R);if((j.width>z||j.height>z)&&(Z=z/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(Z*j.width),Ae=Math.floor(Z*j.height);u===void 0&&(u=g($,Ae));let ue=S?g($,Ae):u;return ue.width=$,ue.height=Ae,ue.getContext("2d").drawImage(R,0,0,$,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+Ae+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,S,z,Z,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),S===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),S===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){let Ae=j?Bs:Ke.getTransfer(Z);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=Ae===nt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(R,S){let z;return R?S===null||S===si||S===Pi?z=s.DEPTH24_STENCIL8:S===En?z=s.DEPTH32F_STENCIL8:S===gs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===si||S===Pi?z=s.DEPTH_COMPONENT24:S===En?z=s.DEPTH_COMPONENT32F:S===gs&&(z=s.DEPTH_COMPONENT16),z}function w(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=R.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&h.delete(S)}function P(R){let S=R.target;S.removeEventListener("dispose",P),y(S)}function I(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,Z=d.get(z);if(Z){let j=Z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&x(R),Object.keys(Z).length===0&&d.delete(z)}n.remove(R)}function x(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let z=R.source,Z=d.get(z);delete Z[S.__cacheKey],a.memory.textures--}function y(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let j=0;j<S.__webglFramebuffer[Z].length;j++)s.deleteFramebuffer(S.__webglFramebuffer[Z][j]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=R.textures;for(let Z=0,j=z.length;Z<j;Z++){let $=n.get(z[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[Z])}n.remove(R)}let A=0;function L(){A=0}function U(){let R=A;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),A+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let z=n.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,S);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function H(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function te(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function W(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){ae(z,R,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let ce={[xi]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Kr]:s.MIRRORED_REPEAT},de={[jt]:s.NEAREST,[Sh]:s.NEAREST_MIPMAP_NEAREST,[lr]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[Fa]:s.LINEAR_MIPMAP_NEAREST,[ii]:s.LINEAR_MIPMAP_LINEAR},xe={[wh]:s.NEVER,[Lh]:s.ALWAYS,[Ah]:s.LESS,[Fl]:s.LEQUAL,[Rh]:s.EQUAL,[Ih]:s.GEQUAL,[Ch]:s.GREATER,[Ph]:s.NOTEQUAL};function Fe(R,S){if(S.type===En&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===Fa||S.magFilter===lr||S.magFilter===ii||S.minFilter===dn||S.minFilter===Fa||S.minFilter===lr||S.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ce[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ce[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ce[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,de[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==lr&&S.minFilter!==ii||S.type===En&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let Z=S.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let $=k(S);if($!==R.__cacheKey){j[$]===void 0&&(j[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[$].usedTimes++;let Ae=j[R.__cacheKey];Ae!==void 0&&(j[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&x(S)),R.__cacheKey=$,R.__webglTexture=j[$].texture}return z}function Y(R,S,z){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let j=Ze(R,S),$=S.source;t.bindTexture(Z,R.__webglTexture,s.TEXTURE0+z);let Ae=n.get($);if($.version!==Ae.__version||j===!0){t.activeTexture(s.TEXTURE0+z);let ue=Ke.getPrimaries(Ke.workingColorSpace),Me=S.colorSpace===Vn?null:Ke.getPrimaries(S.colorSpace),Xe=S.colorSpace===Vn||ue===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let re=_(S.image,!1,i.maxTextureSize);re=De(S,re);let Ee=r.convert(S.format,S.colorSpace),Ue=r.convert(S.type),Ne=b(S.internalFormat,Ee,Ue,S.colorSpace,S.isVideoTexture);Fe(Z,S);let Te,Ye=S.mipmaps,Ge=S.isVideoTexture!==!0,rt=Ae.__version===void 0||j===!0,F=$.dataReady,pe=w(S,re);if(S.isDepthTexture)Ne=v(S.format===vi,S.type),rt&&(Ge?t.texStorage2D(s.TEXTURE_2D,1,Ne,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,Ne,re.width,re.height,0,Ee,Ue,null));else if(S.isDataTexture)if(Ye.length>0){Ge&&rt&&t.texStorage2D(s.TEXTURE_2D,pe,Ne,Ye[0].width,Ye[0].height);for(let X=0,Q=Ye.length;X<Q;X++)Te=Ye[X],Ge?F&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Te.width,Te.height,Ee,Ue,Te.data):t.texImage2D(s.TEXTURE_2D,X,Ne,Te.width,Te.height,0,Ee,Ue,Te.data);S.generateMipmaps=!1}else Ge?(rt&&t.texStorage2D(s.TEXTURE_2D,pe,Ne,re.width,re.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re.width,re.height,Ee,Ue,re.data)):t.texImage2D(s.TEXTURE_2D,0,Ne,re.width,re.height,0,Ee,Ue,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Ne,Ye[0].width,Ye[0].height,re.depth);for(let X=0,Q=Ye.length;X<Q;X++)if(Te=Ye[X],S.format!==sn)if(Ee!==null)if(Ge){if(F)if(S.layerUpdates.size>0){let ye=Gl(Te.width,Te.height,S.format,S.type);for(let _e of S.layerUpdates){let ze=Te.data.subarray(_e*ye/Te.data.BYTES_PER_ELEMENT,(_e+1)*ye/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,_e,Te.width,Te.height,1,Ee,ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,Te.width,Te.height,re.depth,Ee,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Ne,Te.width,Te.height,re.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,Te.width,Te.height,re.depth,Ee,Ue,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Ne,Te.width,Te.height,re.depth,0,Ee,Ue,Te.data)}else{Ge&&rt&&t.texStorage2D(s.TEXTURE_2D,pe,Ne,Ye[0].width,Ye[0].height);for(let X=0,Q=Ye.length;X<Q;X++)Te=Ye[X],S.format!==sn?Ee!==null?Ge?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Ne,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?F&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Te.width,Te.height,Ee,Ue,Te.data):t.texImage2D(s.TEXTURE_2D,X,Ne,Te.width,Te.height,0,Ee,Ue,Te.data)}else if(S.isDataArrayTexture)if(Ge){if(rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Ne,re.width,re.height,re.depth),F)if(S.layerUpdates.size>0){let X=Gl(re.width,re.height,S.format,S.type);for(let Q of S.layerUpdates){let ye=re.data.subarray(Q*X/re.data.BYTES_PER_ELEMENT,(Q+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,Ee,Ue,ye)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ee,Ue,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,re.width,re.height,re.depth,0,Ee,Ue,re.data);else if(S.isData3DTexture)Ge?(rt&&t.texStorage3D(s.TEXTURE_3D,pe,Ne,re.width,re.height,re.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ee,Ue,re.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,re.width,re.height,re.depth,0,Ee,Ue,re.data);else if(S.isFramebufferTexture){if(rt)if(Ge)t.texStorage2D(s.TEXTURE_2D,pe,Ne,re.width,re.height);else{let X=re.width,Q=re.height;for(let ye=0;ye<pe;ye++)t.texImage2D(s.TEXTURE_2D,ye,Ne,X,Q,0,Ee,Ue,null),X>>=1,Q>>=1}}else if(Ye.length>0){if(Ge&&rt){let X=ge(Ye[0]);t.texStorage2D(s.TEXTURE_2D,pe,Ne,X.width,X.height)}for(let X=0,Q=Ye.length;X<Q;X++)Te=Ye[X],Ge?F&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Ee,Ue,Te):t.texImage2D(s.TEXTURE_2D,X,Ne,Ee,Ue,Te);S.generateMipmaps=!1}else if(Ge){if(rt){let X=ge(re);t.texStorage2D(s.TEXTURE_2D,pe,Ne,X.width,X.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee,Ue,re)}else t.texImage2D(s.TEXTURE_2D,0,Ne,Ee,Ue,re);m(S)&&p(Z),Ae.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ae(R,S,z){if(S.image.length!==6)return;let Z=Ze(R,S),j=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let $=n.get(j);if(j.version!==$.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);let Ae=Ke.getPrimaries(Ke.workingColorSpace),ue=S.colorSpace===Vn?null:Ke.getPrimaries(S.colorSpace),Me=S.colorSpace===Vn||Ae===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Xe=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,Ee=[];for(let Q=0;Q<6;Q++)!Xe&&!re?Ee[Q]=_(S.image[Q],!0,i.maxCubemapSize):Ee[Q]=re?S.image[Q].image:S.image[Q],Ee[Q]=De(S,Ee[Q]);let Ue=Ee[0],Ne=r.convert(S.format,S.colorSpace),Te=r.convert(S.type),Ye=b(S.internalFormat,Ne,Te,S.colorSpace),Ge=S.isVideoTexture!==!0,rt=$.__version===void 0||Z===!0,F=j.dataReady,pe=w(S,Ue);Fe(s.TEXTURE_CUBE_MAP,S);let X;if(Xe){Ge&&rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,Ye,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){X=Ee[Q].mipmaps;for(let ye=0;ye<X.length;ye++){let _e=X[ye];S.format!==sn?Ne!==null?Ge?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,_e.width,_e.height,Ne,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,Ye,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,_e.width,_e.height,Ne,Te,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,Ye,_e.width,_e.height,0,Ne,Te,_e.data)}}}else{if(X=S.mipmaps,Ge&&rt){X.length>0&&pe++;let Q=ge(Ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,Ye,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){Ge?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ee[Q].width,Ee[Q].height,Ne,Te,Ee[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,Ee[Q].width,Ee[Q].height,0,Ne,Te,Ee[Q].data);for(let ye=0;ye<X.length;ye++){let ze=X[ye].image[Q].image;Ge?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,ze.width,ze.height,Ne,Te,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,Ye,ze.width,ze.height,0,Ne,Te,ze.data)}}else{Ge?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Te,Ee[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,Ne,Te,Ee[Q]);for(let ye=0;ye<X.length;ye++){let _e=X[ye];Ge?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Ne,Te,_e.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,Ye,Ne,Te,_e.image[Q])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ve(R,S,z,Z,j,$){let Ae=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),Me=b(z.internalFormat,Ae,ue,z.colorSpace),Xe=n.get(S),re=n.get(z);if(re.__renderTarget=S,!Xe.__hasExternalTextures){let Ee=Math.max(1,S.width>>$),Ue=Math.max(1,S.height>>$);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,$,Me,Ee,Ue,S.depth,0,Ae,ue,null):t.texImage2D(j,$,Me,Ee,Ue,0,Ae,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Se(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,j,re.__webglTexture,0,ie(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,j,re.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let Z=S.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=v(S.stencilBuffer,j),Ae=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=ie(S);Se(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,$,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,R)}else{let Z=S.textures;for(let j=0;j<Z.length;j++){let $=Z[j],Ae=r.convert($.format,$.colorSpace),ue=r.convert($.type),Me=b($.internalFormat,Ae,ue,$.colorSpace),Xe=ie(S);z&&Se(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,Me,S.width,S.height):Se(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe,Me,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Me,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let j=Z.__webglTexture,$=ie(S);if(S.depthTexture.format===gi)Se(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(S.depthTexture.format===vi)Se(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function qe(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ce(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),oe(S.__webglDepthbuffer[Z],R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,$)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),oe(S.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,j)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(R,S,z){let Z=n.get(R);S!==void 0&&ve(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&qe(R)}function fe(R){let S=R.texture,z=n.get(R),Z=n.get(S);R.addEventListener("dispose",P);let j=R.textures,$=R.isWebGLCubeRenderTarget===!0,Ae=j.length>1;if(Ae||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let Me=0;Me<S.mipmaps.length;Me++)z.__webglFramebuffer[ue][Me]=s.createFramebuffer()}else z.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)z.__webglFramebuffer[ue]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let ue=0,Me=j.length;ue<Me;ue++){let Xe=n.get(j[ue]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Se(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<j.length;ue++){let Me=j[ue];z.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let Xe=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),Ee=b(Me.internalFormat,Xe,re,Me.colorSpace,R.isXRRenderTarget===!0),Ue=ie(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Ee,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ve(z.__webglFramebuffer[ue][Me],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me);else ve(z.__webglFramebuffer[ue],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ue=0,Me=j.length;ue<Me;ue++){let Xe=j[ue],re=n.get(Xe);t.bindTexture(s.TEXTURE_2D,re.__webglTexture),Fe(s.TEXTURE_2D,Xe),ve(z.__webglFramebuffer,R,Xe,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,0),m(Xe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),Fe(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ve(z.__webglFramebuffer[Me],R,S,s.COLOR_ATTACHMENT0,ue,Me);else ve(z.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,ue,0);m(S)&&p(ue),t.unbindTexture()}R.depthBuffer&&qe(R)}function J(R){let S=R.textures;for(let z=0,Z=S.length;z<Z;z++){let j=S[z];if(m(j)){let $=M(R),Ae=n.get(j).__webglTexture;t.bindTexture($,Ae),p($),t.unbindTexture()}}}let K=[],C=[];function Re(R){if(R.samples>0){if(Se(R)===!1){let S=R.textures,z=R.width,Z=R.height,j=s.COLOR_BUFFER_BIT,$=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(R),ue=S.length>1;if(ue)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let Xe=n.get(S[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,j,s.NEAREST),l===!0&&(K.length=0,C.length=0,K.push(s.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.resolveDepthBuffer===!1&&(K.push($),C.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let Xe=n.get(S[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ie(R){return Math.min(i.maxSamples,R.samples)}function Se(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function De(R,S){let z=R.colorSpace,Z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Mi&&z!==Vn&&(Ke.getTransfer(z)===nt?(Z!==sn||j!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=W,this.rebindTextures=ne,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Se}function rg(s,e){function t(n,i=Vn){let r,a=Ke.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===Ba)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return s.BYTE;if(n===Tl)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===Na)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===_s)return s.HALF_FLOAT;if(n===Al)return s.ALPHA;if(n===Rl)return s.RGB;if(n===sn)return s.RGBA;if(n===Cl)return s.LUMINANCE;if(n===Pl)return s.LUMINANCE_ALPHA;if(n===gi)return s.DEPTH_COMPONENT;if(n===vi)return s.DEPTH_STENCIL;if(n===Il)return s.RED;if(n===ka)return s.RED_INTEGER;if(n===Ll)return s.RG;if(n===za)return s.RG_INTEGER;if(n===Ha)return s.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Va||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ka||n===Ja||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===co||n===ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===uo||n===fo||n===po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ht,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:ag,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends On{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new tc,m=t.getContextAttributes(),p=null,M=null,b=[],v=[],w=new O,T=null,P=new St;P.viewport=new tt;let I=new St;I.viewport=new tt;let x=[P,I],y=new ba,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=b[Y];return ae===void 0&&(ae=new as,b[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=b[Y];return ae===void 0&&(ae=new as,b[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=b[Y];return ae===void 0&&(ae=new as,b[Y]=ae),ae.getHandSpace()};function U(Y){let ae=v.indexOf(Y.inputSource);if(ae===-1)return;let ve=b[ae];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",q);for(let Y=0;Y<b.length;Y++){let ae=v[Y];ae!==null&&(v[Y]=null,b[Y].disconnect(ae))}A=null,L=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,oe=null,Ce=null;m.depth&&(Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?vi:gi,oe=m.stencil?Pi:si);let qe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:sn,type:bn,depthTexture:new Zs(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ze.setContext(i),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(Y){for(let ae=0;ae<Y.removed.length;ae++){let ve=Y.removed[ae],oe=v.indexOf(ve);oe>=0&&(v[oe]=null,b[oe].disconnect(ve))}for(let ae=0;ae<Y.added.length;ae++){let ve=Y.added[ae],oe=v.indexOf(ve);if(oe===-1){for(let qe=0;qe<b.length;qe++)if(qe>=v.length){v.push(ve),oe=qe;break}else if(v[qe]===null){v[qe]=ve,oe=qe;break}if(oe===-1)break}let Ce=b[oe];Ce&&Ce.connect(ve)}}let H=new D,te=new D;function W(Y,ae,ve){H.setFromMatrixPosition(ae.matrixWorld),te.setFromMatrixPosition(ve.matrixWorld);let oe=H.distanceTo(te),Ce=ae.projectionMatrix.elements,qe=ve.projectionMatrix.elements,ne=Ce[14]/(Ce[10]-1),fe=Ce[14]/(Ce[10]+1),J=(Ce[9]+1)/Ce[5],K=(Ce[9]-1)/Ce[5],C=(Ce[8]-1)/Ce[0],Re=(qe[8]+1)/qe[0],ie=ne*C,Se=ne*Re,le=oe/(-C+Re),De=le*-C;if(ae.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(De),Y.translateZ(le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ce[10]===-1)Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let ge=ne+le,R=fe+le,S=ie-De,z=Se+(oe-De),Z=J*fe/R*ge,j=K*fe/R*ge;Y.projectionMatrix.makePerspective(S,z,Z,j,ge,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ce(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ae=Y.near,ve=Y.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=I.near=P.near=ae,y.far=I.far=P.far=ve,(A!==y.near||L!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,L=y.far),P.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,y.layers.mask=P.layers.mask|I.layers.mask;let oe=Y.parent,Ce=y.cameras;ce(y,oe);for(let qe=0;qe<Ce.length;qe++)ce(Ce[qe],oe);Ce.length===2?W(y,P,I):y.projectionMatrix.copy(P.projectionMatrix),de(Y,y,oe)};function de(Y,ae,ve){ve===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let xe=null;function Fe(Y,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let oe=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,oe=!0);for(let ne=0;ne<ve.length;ne++){let fe=ve[ne],J=null;if(f!==null)J=f.getViewport(fe);else{let C=u.getViewSubImage(d,fe);J=C.viewport,ne===0&&(e.setRenderTargetTextures(M,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(M))}let K=x[ne];K===void 0&&(K=new St,K.layers.enable(ne),K.viewport=new tt,x[ne]=K),K.matrix.fromArray(fe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(fe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(J.x,J.y,J.width,J.height),ne===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),oe===!0&&y.cameras.push(K)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let ne=u.getDepthInformation(ve[0]);ne&&ne.isValid&&ne.texture&&_.init(e,ne,i.renderState)}}for(let ve=0;ve<b.length;ve++){let oe=v[ve],Ce=b[ve];oe!==null&&Ce!==void 0&&Ce.update(oe,ae,c||a)}xe&&xe(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Ze=new fu;Ze.setAnimationLoop(Fe),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},Di=new fn,lg=new ct;function cg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ol(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Di)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hg(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let v=b.program;n.uniformBlockBinding(M,v)}function c(M,b){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(M,w);let T=e.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){let b=u();M.__bindingPointIndex=b;let v=s.createBuffer(),w=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=i[M.id],v=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,P=v.length;T<P;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let x=0,y=I.length;x<y;x++){let A=I[x];if(f(A,T,x,w)===!0){let L=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],k=0;for(let q=0;q<U.length;q++){let H=U[q],te=_(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,L+k,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,k),k+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,b,v,w){let T=M.value,P=b+"_"+v;if(w[P]===void 0)return typeof T=="number"||typeof T=="boolean"?w[P]=T:w[P]=T.clone(),!0;{let I=w[P];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[P]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){let b=M.uniforms,v=0,w=16;for(let P=0,I=b.length;P<I;P++){let x=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,A=x.length;y<A;y++){let L=x[y],U=Array.isArray(L.value)?L.value:[L.value];for(let k=0,q=U.length;k<q;k++){let H=U[k],te=_(H),W=v%w,ce=W%te.boundary,de=W+ce;v+=ce,de!==0&&w-de<te.storage&&(v+=w-de),L.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=te.storage}}}let T=v%w;return T>0&&(v+=w-T),M.__size=v,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var xo=class{constructor(e={}){let{canvas:t=Dh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Gn,this.toneMappingExposure=1;let v=this,w=!1,T=0,P=0,I=null,x=-1,y=null,A=new tt,L=new tt,U=null,k=new He(0),q=0,H=t.width,te=t.height,W=1,ce=null,de=null,xe=new tt(0,0,H,te),Fe=new tt(0,0,H,te),Ze=!1,Y=new cs,ae=!1,ve=!1;this.transmissionResolutionScale=1;let oe=new ct,Ce=new ct,qe=new D,ne=new tt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function K(){return I===null?W:1}let C=n;function Re(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),C===null){let N="webgl2";if(C=Re(N,E),C===null)throw Re(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,Se,le,De,ge,R,S,z,Z,j,$,Ae,ue,Me,Xe,re,Ee,Ue,Ne,Te,Ye,Ge,rt,F;function pe(){ie=new Rm(C),ie.init(),Ge=new rg(C,ie),Se=new Mm(C,ie,e,Ge),le=new ig(C,ie),Se.reverseDepthBuffer&&d&&le.buffers.depth.setReversed(!0),De=new Im(C),ge=new W0,R=new sg(C,ie,le,ge,Se,Ge,De),S=new bm(v),z=new Am(v),Z=new Nd(C),rt=new xm(C,Z),j=new Cm(C,Z,De,rt),$=new Dm(C,j,Z,De),Ne=new Lm(C,Se,R),re=new Sm(ge),Ae=new V0(v,S,z,ie,Se,rt,re),ue=new cg(v,ge),Me=new q0,Xe=new Q0(ie),Ue=new ym(v,S,z,le,$,f,l),Ee=new tg(v,$,Se),F=new hg(C,De,Se,le),Te=new vm(C,ie,De),Ye=new Pm(C,ie,De),De.programs=Ae.programs,v.capabilities=Se,v.extensions=ie,v.properties=ge,v.renderLists=Me,v.shadowMap=Ee,v.state=le,v.info=De}pe();let X=new nc(v,C);this.xr=X,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(H,te,!1))},this.getSize=function(E){return E.set(H,te)},this.setSize=function(E,N,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,te=N,t.width=Math.floor(E*W),t.height=Math.floor(N*W),G===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*W,te*W).floor()},this.setDrawingBufferSize=function(E,N,G){H=E,te=N,W=G,t.width=Math.floor(E*G),t.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,N,G,V){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,N,G,V),le.viewport(A.copy(xe).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,N,G,V){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,N,G,V),le.scissor(L.copy(Fe).multiplyScalar(W).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){le.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,G=!0){let V=0;if(E){let B=!1;if(I!==null){let se=I.texture.format;B=se===Ha||se===za||se===ka}if(B){let se=I.texture.type,me=se===bn||se===si||se===gs||se===Pi||se===Ba||se===Oa,be=Ue.getClearColor(),we=Ue.getClearAlpha(),Be=be.r,Oe=be.g,Ie=be.b;me?(g[0]=Be,g[1]=Oe,g[2]=Ie,g[3]=we,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Be,_[1]=Oe,_[2]=Ie,_[3]=we,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}N&&(V|=C.DEPTH_BUFFER_BIT),G&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ue.dispose(),Me.dispose(),Xe.dispose(),ge.dispose(),S.dispose(),z.dispose(),$.dispose(),rt.dispose(),F.dispose(),Ae.dispose(),X.dispose(),X.removeEventListener("sessionstart",oc),X.removeEventListener("sessionend",lc),ai.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=De.autoReset,N=Ee.enabled,G=Ee.autoUpdate,V=Ee.needsUpdate,B=Ee.type;pe(),De.autoReset=E,Ee.enabled=N,Ee.autoUpdate=G,Ee.needsUpdate=V,Ee.type=B}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){let N=E.target;N.removeEventListener("dispose",ze),ft(N)}function ft(E){It(E),ge.remove(E)}function It(E){let N=ge.get(E).programs;N!==void 0&&(N.forEach(function(G){Ae.releaseProgram(G)}),E.isShaderMaterial&&Ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,V,B,se){N===null&&(N=fe);let me=B.isMesh&&B.matrixWorld.determinant()<0,be=xu(E,N,G,V,B);le.setMaterial(V,me);let we=G.index,Be=1;if(V.wireframe===!0){if(we=j.getWireframeAttribute(G),we===void 0)return;Be=2}let Oe=G.drawRange,Ie=G.attributes.position,$e=Oe.start*Be,Qe=(Oe.start+Oe.count)*Be;se!==null&&($e=Math.max($e,se.start*Be),Qe=Math.min(Qe,(se.start+se.count)*Be)),we!==null?($e=Math.max($e,0),Qe=Math.min(Qe,we.count)):Ie!=null&&($e=Math.max($e,0),Qe=Math.min(Qe,Ie.count));let vt=Qe-$e;if(vt<0||vt===1/0)return;rt.setup(B,V,be,G,we);let pt,Je=Te;if(we!==null&&(pt=Z.get(we),Je=Ye,Je.setIndex(pt)),B.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*K()),Je.setMode(C.LINES)):Je.setMode(C.TRIANGLES);else if(B.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),le.setLineWidth(Le*K()),B.isLineSegments?Je.setMode(C.LINES):B.isLineLoop?Je.setMode(C.LINE_LOOP):Je.setMode(C.LINE_STRIP)}else B.isPoints?Je.setMode(C.POINTS):B.isSprite&&Je.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ri("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Je.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Le=B._multiDrawStarts,Ct=B._multiDrawCounts,je=B._multiDrawCount,an=we?Z.get(we).bytesPerElement:1,Ni=ge.get(V).currentProgram.getUniforms();for(let Gt=0;Gt<je;Gt++)Ni.setValue(C,"_gl_DrawID",Gt),Je.render(Le[Gt]/an,Ct[Gt])}else if(B.isInstancedMesh)Je.renderInstances($e,vt,B.count);else if(G.isInstancedBufferGeometry){let Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,Le);Je.renderInstances($e,vt,Ct)}else Je.render($e,vt)};function et(E,N,G){E.transparent===!0&&E.side===Yt&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,gr(E,N,G),E.side=Bn,E.needsUpdate=!0,gr(E,N,G),E.side=Yt):gr(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),p=Xe.get(G),p.init(N),b.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==G&&E.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let V=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let se=B.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let be=se[me];et(be,G,B),V.add(be)}else et(se,G,B),V.add(se)}),p=b.pop(),V},this.compileAsync=function(E,N,G=null){let V=this.compile(E,N,G);return new Promise(B=>{function se(){if(V.forEach(function(me){ge.get(me).currentProgram.isReady()&&V.delete(me)}),V.size===0){B(E);return}setTimeout(se,10)}ie.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let rn=null;function wn(E){rn&&rn(E)}function oc(){ai.stop()}function lc(){ai.start()}let ai=new fu;ai.setAnimationLoop(wn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(E){rn=E,X.setAnimationLoop(E),E===null?ai.stop():ai.start()},X.addEventListener("sessionstart",oc),X.addEventListener("sessionend",lc),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,I),p=Xe.get(E,b.length),p.init(N),b.push(p),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ce),ve=this.localClippingEnabled,ae=re.init(this.clippingPlanes,ve),m=Me.get(E,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){let se=v.xr.getDepthSensingMesh();se!==null&&So(se,N,-1/0,v.sortObjects)}So(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ce,de),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&Ue.addToRenderList(m,E),this.info.render.frame++,ae===!0&&re.beginShadows();let G=p.state.shadowsArray;Ee.render(G,E,N),ae===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){let se=N.cameras;if(B.length>0)for(let me=0,be=se.length;me<be;me++){let we=se[me];hc(V,B,E,we)}J&&Ue.render(E);for(let me=0,be=se.length;me<be;me++){let we=se[me];cc(m,E,we,we.viewport)}}else B.length>0&&hc(V,B,E,N),J&&Ue.render(E),cc(m,E,N);I!==null&&P===0&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,N),rt.resetDefaultState(),x=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],ae===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function So(E,N,G,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){V&&ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);let me=$.update(E),be=E.material;be.visible&&m.push(E,me,be,G,ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let me=$.update(E),be=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ne.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ne.copy(me.boundingSphere.center)),ne.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){let we=me.groups;for(let Be=0,Oe=we.length;Be<Oe;Be++){let Ie=we[Be],$e=be[Ie.materialIndex];$e&&$e.visible&&m.push(E,me,$e,G,ne.z,Ie)}}else be.visible&&m.push(E,me,be,G,ne.z,null)}}let se=E.children;for(let me=0,be=se.length;me<be;me++)So(se[me],N,G,V)}function cc(E,N,G,V){let B=E.opaque,se=E.transmissive,me=E.transparent;p.setupLightsView(G),ae===!0&&re.setGlobalState(v.clippingPlanes,G),V&&le.viewport(A.copy(V)),B.length>0&&mr(B,N,G),se.length>0&&mr(se,N,G),me.length>0&&mr(me,N,G),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function hc(E,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new xn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?_s:bn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let se=p.state.transmissionRenderTarget[V.id],me=V.viewport||A;se.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);let be=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),J&&Ue.render(G);let we=v.toneMapping;v.toneMapping=Gn;let Be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ae===!0&&re.setGlobalState(v.clippingPlanes,V),mr(E,G,V),R.updateMultisampleRenderTarget(se),R.updateRenderTargetMipmap(se),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ie=0,$e=N.length;Ie<$e;Ie++){let Qe=N[Ie],vt=Qe.object,pt=Qe.geometry,Je=Qe.material,Le=Qe.group;if(Je.side===Yt&&vt.layers.test(V.layers)){let Ct=Je.side;Je.side=Bt,Je.needsUpdate=!0,uc(vt,G,V,pt,Je,Le),Je.side=Ct,Je.needsUpdate=!0,Oe=!0}}Oe===!0&&(R.updateMultisampleRenderTarget(se),R.updateRenderTargetMipmap(se))}v.setRenderTarget(be),v.setClearColor(k,q),Be!==void 0&&(V.viewport=Be),v.toneMapping=we}function mr(E,N,G){let V=N.isScene===!0?N.overrideMaterial:null;for(let B=0,se=E.length;B<se;B++){let me=E[B],be=me.object,we=me.geometry,Be=V===null?me.material:V,Oe=me.group;be.layers.test(G.layers)&&uc(be,N,G,we,Be,Oe)}}function uc(E,N,G,V,B,se){E.onBeforeRender(v,N,G,V,B,se),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,N,G,V,E,se),B.transparent===!0&&B.side===Yt&&B.forceSinglePass===!1?(B.side=Bt,B.needsUpdate=!0,v.renderBufferDirect(G,N,V,B,E,se),B.side=Bn,B.needsUpdate=!0,v.renderBufferDirect(G,N,V,B,E,se),B.side=Yt):v.renderBufferDirect(G,N,V,B,E,se),E.onAfterRender(v,N,G,V,B,se)}function gr(E,N,G){N.isScene!==!0&&(N=fe);let V=ge.get(E),B=p.state.lights,se=p.state.shadowsArray,me=B.state.version,be=Ae.getParameters(E,B.state,se,N,G),we=Ae.getProgramCacheKey(be),Be=V.programs;V.environment=E.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(E.isMeshStandardMaterial?z:S).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",ze),Be=new Map,V.programs=Be);let Oe=Be.get(we);if(Oe!==void 0){if(V.currentProgram===Oe&&V.lightsStateVersion===me)return fc(E,be),Oe}else be.uniforms=Ae.getUniforms(E),E.onBeforeCompile(be,v),Oe=Ae.acquireProgram(be,we),Be.set(we,Oe),V.uniforms=be.uniforms;let Ie=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=re.uniform),fc(E,be),V.needsLights=Mu(E),V.lightsStateVersion=me,V.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Oe,V.uniformsList=null,Oe}function dc(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=vs.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function fc(E,N){let G=ge.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function xu(E,N,G,V,B){N.isScene!==!0&&(N=fe),R.resetTextureUnits();let se=N.fog,me=V.isMeshStandardMaterial?N.environment:null,be=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Mi,we=(V.isMeshStandardMaterial?z:S).get(V.envMap||me),Be=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Oe=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,Qe=!!G.morphAttributes.color,vt=Gn;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(vt=v.toneMapping);let pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=pt!==void 0?pt.length:0,Le=ge.get(V),Ct=p.state.lights;if(ae===!0&&(ve===!0||E!==y)){let Ft=E===y&&V.id===x;re.setState(V,E,Ft)}let je=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ct.state.version||Le.outputColorSpace!==be||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==we||V.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==Oe||Le.morphTargets!==Ie||Le.morphNormals!==$e||Le.morphColors!==Qe||Le.toneMapping!==vt||Le.morphTargetsCount!==Je)&&(je=!0):(je=!0,Le.__version=V.version);let an=Le.currentProgram;je===!0&&(an=gr(V,N,B));let Ni=!1,Gt=!1,bs=!1,ht=an.getUniforms(),$t=Le.uniforms;if(le.useProgram(an.program)&&(Ni=!0,Gt=!0,bs=!0),V.id!==x&&(x=V.id,Gt=!0),Ni||y!==E){le.buffers.depth.getReversed()?(oe.copy(E.projectionMatrix),Fh(oe),Nh(oe),ht.setValue(C,"projectionMatrix",oe)):ht.setValue(C,"projectionMatrix",E.projectionMatrix),ht.setValue(C,"viewMatrix",E.matrixWorldInverse);let kt=ht.map.cameraPosition;kt!==void 0&&kt.setValue(C,qe.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&ht.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ht.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Gt=!0,bs=!0)}if(B.isSkinnedMesh){ht.setOptional(C,B,"bindMatrix"),ht.setOptional(C,B,"bindMatrixInverse");let Ft=B.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ht.setValue(C,"boneTexture",Ft.boneTexture,R))}B.isBatchedMesh&&(ht.setOptional(C,B,"batchingTexture"),ht.setValue(C,"batchingTexture",B._matricesTexture,R),ht.setOptional(C,B,"batchingIdTexture"),ht.setValue(C,"batchingIdTexture",B._indirectTexture,R),ht.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(C,"batchingColorTexture",B._colorsTexture,R));let Kt=G.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&Ne.update(B,G,an),(Gt||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,ht.setValue(C,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($t.envMap.value=we,$t.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&($t.envMapIntensity.value=N.environmentIntensity),Gt&&(ht.setValue(C,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&vu($t,bs),se&&V.fog===!0&&ue.refreshFogUniforms($t,se),ue.refreshMaterialUniforms($t,V,W,te,p.state.transmissionRenderTarget[E.id]),vs.upload(C,dc(Le),$t,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vs.upload(C,dc(Le),$t,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ht.setValue(C,"center",B.center),ht.setValue(C,"modelViewMatrix",B.modelViewMatrix),ht.setValue(C,"normalMatrix",B.normalMatrix),ht.setValue(C,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ft=V.uniformsGroups;for(let kt=0,bo=Ft.length;kt<bo;kt++){let oi=Ft[kt];F.update(oi,an),F.bind(oi,an)}}return an}function vu(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Mu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,N,G){ge.get(E.texture).__webglTexture=N,ge.get(E.depthTexture).__webglTexture=G;let V=ge.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let G=ge.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Su=C.createFramebuffer();this.setRenderTarget=function(E,N=0,G=0){I=E,T=N,P=G;let V=!0,B=null,se=!1,me=!1;if(E){let we=ge.get(E);if(we.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(we.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(we.__hasExternalTextures)R.rebindTextures(E,ge.get(E.texture).__webglTexture,ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(we.__boundDepthTexture!==Ie){if(Ie!==null&&ge.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(me=!0);let Oe=ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?B=Oe[N][G]:B=Oe[N],se=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?B=ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[G]:B=Oe,A.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else A.copy(xe).multiplyScalar(W).floor(),L.copy(Fe).multiplyScalar(W).floor(),U=Ze;if(G!==0&&(B=Su),le.bindFramebuffer(C.FRAMEBUFFER,B)&&V&&le.drawBuffers(E,B),le.viewport(A),le.scissor(L),le.setScissorTest(U),se){let we=ge.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,G)}else if(me){let we=ge.get(E.texture),Be=N;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.__webglTexture,G,Be)}else if(E!==null&&G!==0){let we=ge.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,G)}x=-1},this.readRenderTargetPixels=function(E,N,G,V,B,se,me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){le.bindFramebuffer(C.FRAMEBUFFER,be);try{let we=E.texture,Be=we.format,Oe=we.type;if(!Se.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&G>=0&&G<=E.height-B&&C.readPixels(N,G,V,B,Ge.convert(Be),Ge.convert(Oe),se)}finally{let we=I!==null?ge.get(I).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,V,B,se,me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){let we=E.texture,Be=we.format,Oe=we.type;if(!Se.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-V&&G>=0&&G<=E.height-B){le.bindFramebuffer(C.FRAMEBUFFER,be);let Ie=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ie),C.bufferData(C.PIXEL_PACK_BUFFER,se.byteLength,C.STREAM_READ),C.readPixels(N,G,V,B,Ge.convert(Be),Ge.convert(Oe),0);let $e=I!==null?ge.get(I).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,$e);let Qe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Uh(C,Qe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ie),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,se),C.deleteBuffer(Ie),C.deleteSync(Qe),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,G=0){E.isTexture!==!0&&(ri("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let V=Math.pow(2,-G),B=Math.floor(E.image.width*V),se=Math.floor(E.image.height*V),me=N!==null?N.x:0,be=N!==null?N.y:0;R.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,me,be,B,se),le.unbindTexture()};let bu=C.createFramebuffer(),Eu=C.createFramebuffer();this.copyTextureToTexture=function(E,N,G=null,V=null,B=0,se=null){E.isTexture!==!0&&(ri("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],N=arguments[2],se=arguments[3]||0,G=null),se===null&&(B!==0?(ri("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let me,be,we,Be,Oe,Ie,$e,Qe,vt,pt=E.isCompressedTexture?E.mipmaps[se]:E.image;if(G!==null)me=G.max.x-G.min.x,be=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,Oe=G.min.y,Ie=G.isBox3?G.min.z:0;else{let Kt=Math.pow(2,-B);me=Math.floor(pt.width*Kt),be=Math.floor(pt.height*Kt),E.isDataArrayTexture?we=pt.depth:E.isData3DTexture?we=Math.floor(pt.depth*Kt):we=1,Be=0,Oe=0,Ie=0}V!==null?($e=V.x,Qe=V.y,vt=V.z):($e=0,Qe=0,vt=0);let Je=Ge.convert(N.format),Le=Ge.convert(N.type),Ct;N.isData3DTexture?(R.setTexture3D(N,0),Ct=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Ct=C.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let je=C.getParameter(C.UNPACK_ROW_LENGTH),an=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ni=C.getParameter(C.UNPACK_SKIP_PIXELS),Gt=C.getParameter(C.UNPACK_SKIP_ROWS),bs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,pt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,Oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ie);let ht=E.isDataArrayTexture||E.isData3DTexture,$t=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Kt=ge.get(E),Ft=ge.get(N),kt=ge.get(Kt.__renderTarget),bo=ge.get(Ft.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,kt.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,bo.__webglFramebuffer);for(let oi=0;oi<we;oi++)ht&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.get(E).__webglTexture,B,Ie+oi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.get(N).__webglTexture,se,vt+oi)),C.blitFramebuffer(Be,Oe,me,be,$e,Qe,me,be,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||ge.has(E)){let Kt=ge.get(E),Ft=ge.get(N);le.bindFramebuffer(C.READ_FRAMEBUFFER,bu),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,Eu);for(let kt=0;kt<we;kt++)ht?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,B,Ie+kt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,B),$t?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ft.__webglTexture,se,vt+kt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ft.__webglTexture,se),B!==0?C.blitFramebuffer(Be,Oe,me,be,$e,Qe,me,be,C.COLOR_BUFFER_BIT,C.NEAREST):$t?C.copyTexSubImage3D(Ct,se,$e,Qe,vt+kt,Be,Oe,me,be):C.copyTexSubImage2D(Ct,se,$e,Qe,Be,Oe,me,be);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $t?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ct,se,$e,Qe,vt,me,be,we,Je,Le,pt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,se,$e,Qe,vt,me,be,we,Je,pt.data):C.texSubImage3D(Ct,se,$e,Qe,vt,me,be,we,Je,Le,pt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,se,$e,Qe,me,be,Je,Le,pt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,se,$e,Qe,pt.width,pt.height,Je,pt.data):C.texSubImage2D(C.TEXTURE_2D,se,$e,Qe,me,be,Je,Le,pt);C.pixelStorei(C.UNPACK_ROW_LENGTH,je),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,an),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ni),C.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,bs),se===0&&N.generateMipmaps&&C.generateMipmap(Ct),le.unbindTexture()},this.copyTextureToTexture3D=function(E,N,G=null,V=null,B=0){return E.isTexture!==!0&&(ri("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,E=arguments[2],N=arguments[3],B=arguments[4]||0),ri('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,G,V,B)},this.initRenderTarget=function(E){ge.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){T=0,P=0,I=null,le.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function Ot(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");return i&&t(i,s,e),n}function Zt(s,{color:e=!1,repeatX:t=1,repeatY:n=1,maxAniso:i=4}={}){let r=new Ei(s);return r.wrapS=xi,r.wrapT=xi,r.repeat.set(t,n),r.anisotropy=i,e&&(r.colorSpace=At),r.needsUpdate=!0,r}function dg(s){let t=4219,n=()=>(t=t*16807%2147483647,(t-1)/2147483646),i=[];for(let c=0;c<240;c+=1)i.push({x:n()*1024,w:1.5+n()*7,dark:n()<.55,alpha:.04+n()*.1,wave:(n()-.5)*14,freq:.004+n()*.008});let r=[];for(let c=0;c<110;c+=1){let h=n()*1024,u=40+n()*(1024*.35),d=984-n()*(1024*.35);r.push({x0:u,y0:h,x1:d,y1:h+(n()-.5)*28,w:.8+n()*1.6,alpha:.08+n()*.14})}let a=Ot(1024,1024,(c,h,u)=>{let f=h/4,g=[["#C89B67","#DDB682","#C49661"],["#CFA26E","#E3BD89","#CA9D68"],["#C59763","#D9B17C","#C1925E"],["#CCA06B","#E0B985","#C79964"]];for(let _=0;_<4;_+=1){let m=c.createLinearGradient(_*f,0,(_+1)*f,0);m.addColorStop(0,g[_][0]),m.addColorStop(.5,g[_][1]),m.addColorStop(1,g[_][2]),c.fillStyle=m,c.fillRect(_*f,0,f+1,u)}for(let _=0;_<i.length;_+=1){let m=i[_];c.strokeStyle=m.dark?`rgba(116, 72, 32, ${m.alpha})`:`rgba(255, 242, 214, ${m.alpha*.85})`,c.lineWidth=m.w,c.beginPath(),c.moveTo(m.x,0);for(let p=0;p<=u;p+=64)c.lineTo(m.x+Math.sin(p*m.freq)*m.wave,p);c.stroke()}c.fillStyle="rgba(72, 44, 18, 0.24)";for(let _=1;_<4;_+=1)c.fillRect(_*f-1,0,2,u);for(let _=0;_<r.length;_+=1){let m=r[_];c.strokeStyle=`rgba(82, 50, 22, ${m.alpha})`,c.lineWidth=m.w,c.beginPath(),c.moveTo(m.x0,m.y0),c.lineTo(m.x1,m.y1),c.stroke()}}),o=Ot(1024,1024,(c,h,u)=>{c.fillStyle="#808080",c.fillRect(0,0,h,u);for(let f=0;f<i.length;f+=1){let g=i[f];c.strokeStyle=g.dark?"rgba(95,95,95,0.28)":"rgba(160,160,160,0.22)",c.lineWidth=g.w,c.beginPath(),c.moveTo(g.x,0);for(let _=0;_<=u;_+=64)c.lineTo(g.x+Math.sin(_*g.freq)*g.wave,_);c.stroke()}let d=h/4;c.fillStyle="rgba(40, 40, 40, 0.5)";for(let f=1;f<4;f+=1)c.fillRect(f*d-1,0,2,u);for(let f=0;f<r.length;f+=1){let g=r[f];c.strokeStyle=`rgba(35, 35, 35, ${g.alpha*2.2})`,c.lineWidth=g.w,c.beginPath(),c.moveTo(g.x0,g.y0),c.lineTo(g.x1,g.y1),c.stroke()}}),l=Ot(1024,1024,(c,h,u)=>{let d=c.createLinearGradient(0,0,h,0);d.addColorStop(0,"#6A6A6A"),d.addColorStop(.5,"#525252"),d.addColorStop(1,"#6A6A6A"),c.fillStyle=d,c.fillRect(0,0,h,u);for(let f=0;f<i.length;f+=1){let g=i[f];c.strokeStyle=g.dark?"rgba(130,130,130,0.16)":"rgba(65,65,65,0.14)",c.lineWidth=g.w,c.beginPath(),c.moveTo(g.x,0),c.lineTo(g.x,u),c.stroke()}for(let f=0;f<r.length;f+=1){let g=r[f];c.strokeStyle=`rgba(180, 180, 180, ${g.alpha*1.6})`,c.lineWidth=g.w,c.beginPath(),c.moveTo(g.x0,g.y0),c.lineTo(g.x1,g.y1),c.stroke()}});return{map:Zt(a,{color:!0,repeatX:1,repeatY:4.5,maxAniso:s}),bumpMap:Zt(o,{color:!1,repeatX:1,repeatY:4.5,maxAniso:s}),roughnessMap:Zt(l,{color:!1,repeatX:1,repeatY:4.5,maxAniso:s})}}function fg(s){let t=8813,n=()=>(t=t*16807%2147483647,(t-1)/2147483646),i=Ot(512,512,(a,o,l)=>{a.fillStyle="#22201E",a.fillRect(0,0,o,l);for(let c=0;c<2400;c+=1){let h=n()*o,u=n()*l,d=1+n()*4,f=24+Math.floor(n()*24);a.fillStyle=`rgba(${f}, ${f-1}, ${f-3}, 0.28)`,a.fillRect(h,u,d,d)}a.strokeStyle="rgba(62, 58, 54, 0.14)",a.lineWidth=1.5;for(let c=0;c<12;c+=1){a.beginPath();let h=n()*o,u=n()*l;a.moveTo(h,u);for(let d=0;d<5;d+=1)h+=(n()-.5)*90,u+=(n()-.5)*90,a.lineTo(h,u);a.stroke()}}),r=Ot(512,512,(a,o,l)=>{a.fillStyle="#808080",a.fillRect(0,0,o,l);for(let c=0;c<2200;c+=1){let h=90+Math.floor(n()*75);a.fillStyle=`rgba(${h},${h},${h},0.35)`,a.fillRect(n()*o,n()*l,2+n()*3,2+n()*3)}});return{map:Zt(i,{color:!0,repeatX:4,repeatY:6,maxAniso:s}),bumpMap:Zt(r,{color:!1,repeatX:4,repeatY:6,maxAniso:s})}}function pg(s){let t=1091,n=()=>(t=t*16807%2147483647,(t-1)/2147483646),i=Ot(256,256,(a,o,l)=>{a.fillStyle="#F6F1E6",a.fillRect(0,0,o,l);for(let c=0;c<900;c+=1){let h=n()*o,u=n()*l,d=1+n()*2.5;a.fillStyle=n()<.5?"rgba(222, 210, 190, 0.22)":"rgba(255, 253, 248, 0.28)",a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}}),r=Ot(256,256,(a,o,l)=>{a.fillStyle="#888888",a.fillRect(0,0,o,l);for(let c=0;c<650;c+=1){let h=n()*o,u=n()*l,d=.8+n()*2.2;a.fillStyle=n()<.65?"rgba(65, 65, 65, 0.35)":"rgba(175, 175, 175, 0.25)",a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}});return{map:Zt(i,{color:!0,repeatX:1,repeatY:1,maxAniso:s}),bumpMap:Zt(r,{color:!1,repeatX:1,repeatY:1,maxAniso:s})}}function mg(s){let i=42.666666666666664,r=512/6,a=Ot(512,512,(l,c,h)=>{l.fillStyle="#1E201D",l.fillRect(0,0,c,h);for(let u=0;u<6;u+=1)for(let d=0;d<12;d+=1){let f=(u*11+d*17)%7*3,g=l.createLinearGradient(d*i,u*r,d*i,(u+1)*r);g.addColorStop(0,`rgb(${64+f}, ${68+f}, ${60+f})`),g.addColorStop(1,`rgb(${48+f}, ${52+f}, ${46+f})`),l.fillStyle=g,l.fillRect(d*i+2.5,u*r+2.5,i-5,r-5),l.fillStyle="rgba(255, 255, 255, 0.06)",l.fillRect(d*i+2.5,u*r+2.5,i-5,3)}}),o=Ot(512,512,(l,c,h)=>{l.fillStyle="#202020",l.fillRect(0,0,c,h),l.fillStyle="#D8D8D8";for(let u=0;u<6;u+=1)for(let d=0;d<12;d+=1)l.fillRect(d*i+3,u*r+3,i-6,r-6)});return{map:Zt(a,{color:!0,repeatX:5,repeatY:2.5,maxAniso:s}),bumpMap:Zt(o,{color:!1,repeatX:5,repeatY:2.5,maxAniso:s})}}function gg(s){let t=Ot(256,256,(n,i,r)=>{n.fillStyle="#808080",n.fillRect(0,0,i,r);let a=3137,o=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let l=0;l<220;l+=1){let c=o()*i,h=o()*r,u=6+o()*10,d=n.createRadialGradient(c,h,1,c,h,u);d.addColorStop(0,"rgba(48, 48, 48, 0.45)"),d.addColorStop(.75,"rgba(130, 130, 130, 0.25)"),d.addColorStop(1,"rgba(165, 165, 165, 0)"),n.fillStyle=d,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.fill()}});return Zt(t,{color:!1,repeatX:2,repeatY:2,maxAniso:s})}function sc(s,e){let t=Ot(256,256,(n,i,r)=>{let a=["#F3EBD8","#EFE4CB","#F7F2E7"];n.fillStyle=a[s%3],n.fillRect(0,0,i,r),n.fillStyle="rgba(140, 118, 88, 0.08)";for(let c=0;c<120;c+=1)n.fillRect(c*47%i,c*83%r,14,1.5);n.strokeStyle=s%2===0?"#231D18":"#8C2318",n.lineWidth=4,n.strokeRect(14,14,i-28,r-28),n.fillStyle="#1B1612",n.font='700 68px "Hiragino Mincho ProN", "Songti SC", serif',n.textAlign="center",n.textBaseline="middle";let o=["\u9298\u9152","\u91A4\u6CB9","\u7D14\u7C73"],l=o[s%o.length];n.fillText(l[0],i*.5,r*.34),n.fillText(l[1],i*.5,r*.66),n.fillStyle="#B8281D",n.fillRect(i*.68,r*.66,30,30),n.strokeStyle="#F3EBD8",n.lineWidth=2,n.strokeRect(i*.68+4,r*.66+4,22,22)});return Zt(t,{color:!0,repeatX:1,repeatY:1,maxAniso:e})}function _g(s){let e=Ot(512,512,(t,n,i)=>{let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"#D7A987"),r.addColorStop(.55,"#CFA07E"),r.addColorStop(1,"#B88968"),t.fillStyle=r,t.fillRect(0,0,n,i);let a=t.createRadialGradient(n*.38,i*.58,4,n*.38,i*.58,52);a.addColorStop(0,"rgba(186, 102, 76, 0.22)"),a.addColorStop(1,"rgba(186, 102, 76, 0)"),t.fillStyle=a,t.fillRect(0,0,n,i);let o=t.createRadialGradient(n*.62,i*.58,4,n*.62,i*.58,52);o.addColorStop(0,"rgba(186, 102, 76, 0.22)"),o.addColorStop(1,"rgba(186, 102, 76, 0)"),t.fillStyle=o,t.fillRect(0,0,n,i);let l=t.createRadialGradient(n*.5,i*.78,12,n*.5,i*.78,95);l.addColorStop(0,"rgba(54, 42, 34, 0.22)"),l.addColorStop(1,"rgba(54, 42, 34, 0)"),t.fillStyle=l,t.fillRect(0,0,n,i);for(let c of[-1,1]){let h=n*(.5+c*.088),u=i*.48,d=t.createRadialGradient(h,u,4,h,u,34);d.addColorStop(0,"rgba(72, 46, 32, 0.38)"),d.addColorStop(1,"rgba(72, 46, 32, 0)"),t.fillStyle=d,t.beginPath(),t.arc(h,u,34,0,Math.PI*2),t.fill(),t.fillStyle="#F5F0E8",t.beginPath(),t.ellipse(h,u,17,7.5,-c*.12,0,Math.PI*2),t.fill(),t.fillStyle="#1E1510",t.beginPath(),t.arc(h-c*1.5,u,6.2,0,Math.PI*2),t.fill(),t.fillStyle="#FFFFFF",t.beginPath(),t.arc(h-c*1.5+2.2,u-2,1.8,0,Math.PI*2),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=3.2,t.beginPath(),t.moveTo(h-18,u-3+c*2),t.quadraticCurveTo(h,u-11,h+18,u-3-c*2),t.stroke(),t.fillStyle="#181412",t.save(),t.translate(h,u-20),t.rotate(-c*.22),t.beginPath(),t.moveTo(-22,-4),t.lineTo(22,-1),t.lineTo(20,6),t.lineTo(-20,5),t.closePath(),t.fill(),t.restore()}t.strokeStyle="rgba(92, 56, 36, 0.55)",t.lineWidth=2.4,t.beginPath(),t.moveTo(n*.488,i*.42),t.lineTo(n*.492,i*.465),t.moveTo(n*.512,i*.42),t.lineTo(n*.508,i*.465),t.stroke(),t.fillStyle="rgba(94, 58, 38, 0.35)",t.beginPath(),t.ellipse(n*.488,i*.6,4,2.5,.2,0,Math.PI*2),t.ellipse(n*.512,i*.6,4,2.5,-.2,0,Math.PI*2),t.fill(),t.strokeStyle="#5C3426",t.lineWidth=3.6,t.lineCap="round",t.beginPath(),t.moveTo(n*.445,i*.695),t.quadraticCurveTo(n*.5,i*.682,n*.555,i*.695),t.stroke()});return Zt(e,{color:!0,repeatX:1,repeatY:1,maxAniso:s})}function yg(s){let t=Ot(512,512,(n,i,r)=>{let a=i/2,o=r/2,l=n.createRadialGradient(a,o,18,a,o,i*.5);l.addColorStop(0,"#D4943F"),l.addColorStop(.55,"#AC6B24"),l.addColorStop(.88,"#7A4614"),l.addColorStop(1,"#582F0C"),n.fillStyle=l,n.fillRect(0,0,i,r);for(let c=0;c<36;c+=1){let h=c*.42,u=28+c*6.2;n.strokeStyle=c%2===0?"rgba(246, 206, 128, 0.16)":"rgba(116, 62, 16, 0.18)",n.lineWidth=7+c%4*3,n.lineCap="round",n.beginPath(),n.arc(a,o,Math.min(i*.46,u),h,h+1.45),n.stroke()}});return Zt(t,{color:!0,repeatX:1,repeatY:1,maxAniso:s})}function yu(s,e){let t=Ot(128,128,(i,r,a)=>{let o=i.createRadialGradient(r/2,a/2,2,r/2,a/2,r/2);o.addColorStop(0,s),o.addColorStop(.45,s),o.addColorStop(1,e),i.fillStyle=o,i.fillRect(0,0,r,a)}),n=new Ei(t);return n.colorSpace=At,n.needsUpdate=!0,n}function xg(){let s=Ot(256,64,(t,n,i)=>{let r=t.createLinearGradient(0,0,n,0);r.addColorStop(0,"rgba(255, 240, 210, 0)"),r.addColorStop(.35,"rgba(255, 244, 220, 0.35)"),r.addColorStop(.5,"rgba(255, 250, 238, 0.85)"),r.addColorStop(.65,"rgba(255, 244, 220, 0.35)"),r.addColorStop(1,"rgba(255, 240, 210, 0)"),t.fillStyle=r,t.fillRect(0,0,n,i)}),e=new Ei(s);return e.colorSpace=At,e.needsUpdate=!0,e}function rc(s=0){let e=s===0?[new O(0,0),new O(.11,0),new O(.115,.04),new O(.115,.36),new O(.105,.44),new O(.055,.52),new O(.036,.58),new O(.036,.7),new O(.044,.72),new O(.032,.73)]:s===1?[new O(0,0),new O(.125,0),new O(.132,.05),new O(.128,.3),new O(.1,.38),new O(.048,.44),new O(.042,.54),new O(.048,.56),new O(.035,.57)]:[new O(0,0),new O(.11,0),new O(.16,.14),new O(.165,.28),new O(.12,.4),new O(.068,.48),new O(.088,.54),new O(.072,.55)];return new en(e,24)}function vg(s=1){let e=[new O(0,0),new O(.11*s,0),new O(.115*s,.025*s),new O(.18*s,.07*s),new O(.24*s,.16*s),new O(.26*s,.23*s),new O(.242*s,.235*s),new O(.22*s,.16*s),new O(.15*s,.07*s),new O(0,.035*s)];return new en(e,28)}function Mg(){let s=[new O(0,0),new O(.24,0),new O(.28,.06),new O(.295,.2),new O(.285,.34),new O(.31,.37),new O(.28,.38),new O(.265,.34),new O(.26,.05),new O(0,.03)];return new en(s,28)}function Sg(){let s=[new O(0,0),new O(.46,0),new O(.49,.08),new O(.76,.22),new O(.96,.44),new O(1.04,.66),new O(1,.67)],e=[new O(1,.67),new O(.95,.65),new O(.88,.44),new O(.68,.22),new O(.4,.1),new O(0,.08)];return{outerGeo:new en(s,40),innerGeo:new en(e,40)}}function ac(s=1.22,e=.145,t=!0){let n=new fs;n.moveTo(0,-e*.42),n.lineTo(s*.78,-e*.38),t?n.quadraticCurveTo(s*.96,-e*.16,s,e*.25):n.lineTo(s,e*.2),n.lineTo(s*.94,e*.42),n.lineTo(0,e*.45),n.closePath();let i=new nr(n,{depth:.022,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2});return i.translate(0,0,-.011),i.rotateY(-Math.PI/2),i}var Mo=class{constructor(e){this.canvas=e,this.disposed=!1,this.lastAspect=16/9,this.lastFovDeg=46,this._geometries=[],this._materials=[],this._textures=[],this._envRT=null,this.renderer=null,this.scene=null,this.camera=null,this.misoScene=null,this.misoCamera=null,this.tofuMeshObj=null,this.tofuGeo=null,this.tofuShadowBlob=null,this.keyLight=null,this.keyTarget=null,this.fillLight=null,this.ledMat=null,this.ledHaloMat=null,this.backWallMesh=null,this.burnerFlames=[],this.burnerLights=[],this.kitchenSteamSprites=[],this.shardMeshes=[],this.chefRoot=null,this.chefBodyPivot=null,this.chefHeadPivot=null,this.chefRightArm=null,this.chefLeftArm=null,this.chefRightKnife=null,this.chefRightKatana=null,this.chefLeftKnife=null,this.chefMouthBlade=null,this.chefVariants={},this.chefCoatMeshes=[],this.chefGlintMeshes=[],this.stainPool=[],this.chunkPool=[],this.defeatDicePool=[],this.telegraphPool=[],this.cagePool=[],this.arcPool=[],this.crumbPool=[],this.sparkPool=[],this.steamPool=[],this.misoBrothMesh=null,this.misoCubePool=[],this.misoSteamPool=[],this._init()}_trackGeo(e){return this._geometries.push(e),e}_trackMat(e){return this._materials.push(e),e}_trackTex(e){return this._textures.push(e),e}_init(){if(!this.canvas)return;this.renderer=new xo({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0,alpha:!1}),this.renderer.toneMapping=La,this.renderer.toneMappingExposure=1.15,this.renderer.outputColorSpace=At,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ea,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let e=Math.min(8,this.renderer.capabilities.getMaxAnisotropy?.()||4);this._buildEnvironmentMap(),this.tex={hinoki:dg(e),slate:fg(e),tofu:pg(e),tile:mg(e),copperBump:this._trackTex(gg(e)),sakeLabels:[this._trackTex(sc(0,e)),this._trackTex(sc(1,e)),this._trackTex(sc(2,e))],chefFace:this._trackTex(_g(e)),misoBroth:this._trackTex(yg(e)),shadowBlob:this._trackTex(yu("rgba(20, 12, 6, 0.52)","rgba(20, 12, 6, 0)")),steamSprite:this._trackTex(yu("rgba(248, 245, 240, 0.45)","rgba(248, 245, 240, 0)")),glowHalo:this._trackTex(xg())},this._trackTex(this.tex.hinoki.map),this._trackTex(this.tex.hinoki.bumpMap),this._trackTex(this.tex.hinoki.roughnessMap),this._trackTex(this.tex.slate.map),this._trackTex(this.tex.slate.bumpMap),this._trackTex(this.tex.tofu.map),this._trackTex(this.tex.tofu.bumpMap),this._trackTex(this.tex.tile.map),this._trackTex(this.tex.tile.bumpMap),this.scene=new Si,this.scene.background=new He(460293),this.scene.fog=new os(591622,.036),this._envRT&&(this.scene.environment=this._envRT.texture),this.camera=new St(46,16/9,.1,60),this._buildLighting(),this._buildCounterAndBoard(),this._buildShelvingAndProps(),this._buildBackKitchen(),this._buildSculptedChef(),this._buildDynamicTofuAndPools(),this._buildMisoSoupScene()}_buildEnvironmentMap(){let e=new Ms(this.renderer);e.compileEquirectangularShader();let t=new Si;t.background=new He(723208);let n=[],i=[],r=(a,o,l,c,h,u,d)=>{let f=new at(a,o,l),g=new yt({color:d});n.push(f),i.push(g);let _=new ee(f,g);_.position.set(c,h,u),t.add(_)};r(1.2,.15,16,0,5.2,0,16774626),r(.2,3,12,-6.5,2.2,0,7227174),r(.2,3,12,6.5,2.2,0,7227174),r(8,.2,16,0,-2.5,0,5125406),r(4.5,1.4,.2,0,1.2,-7.2,2013439),this._envRT=e.fromScene(t,.04),e.dispose();for(let a of n)a.dispose();for(let a of i)a.dispose()}_buildLighting(){let e=new ps(16773596,2497298,.58);this.scene.add(e),this.keyLight=new ar(16773852,2.25),this.keyLight.position.set(.45,5.4,1),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.near=.5,this.keyLight.shadow.camera.far=20,this.keyLight.shadow.camera.left=-5.5,this.keyLight.shadow.camera.right=5.5,this.keyLight.shadow.camera.top=6.5,this.keyLight.shadow.camera.bottom=-6.5,this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.025,this.keyTarget=new _t,this.keyTarget.position.set(0,0,-2),this.scene.add(this.keyTarget),this.keyLight.target=this.keyTarget,this.scene.add(this.keyLight),this.fillLight=new ni(16773597,2.35,9.5,1.6),this.fillLight.position.set(0,1.55,1.6),this.scene.add(this.fillLight);let t=new ms(16771270,18,22,Math.PI*.36,.55,1.4);t.position.set(.2,5.2,Vt+2.4);let n=new _t;n.position.set(0,1.35,Vt),this.scene.add(n),t.target=n,this.scene.add(t);let i=new ni(16768950,4.2,16,1.6);i.position.set(0,3.6,-9.5),this.scene.add(i);let r=this._trackMat(new Pe({color:1447447,metalness:.78,roughness:.34})),a=new ee(this._trackGeo(new at(.42,.1,23)),r);a.position.set(0,4.46,-9.2),this.scene.add(a),this.ledMat=this._trackMat(new yt({color:16775404}));let o=new ee(this._trackGeo(new at(.24,.045,22.6)),this.ledMat);o.position.set(0,4.39,-9.2),this.scene.add(o),this.ledHaloMat=this._trackMat(new yt({map:this.tex.glowHalo,color:16771788,transparent:!0,opacity:.36,blending:Pt,depthWrite:!1,side:Yt}));let l=new ee(this._trackGeo(new vn(1.85,22.6)),this.ledHaloMat);l.rotation.x=Math.PI/2,l.position.set(0,4.34,-9.2),this.scene.add(l)}_buildCounterAndBoard(){let n=this._trackMat(new Pe({map:this.tex.hinoki.map,bumpMap:this.tex.hinoki.bumpMap,bumpScale:.012,roughnessMap:this.tex.hinoki.roughnessMap,roughness:.34,metalness:.02,envMapIntensity:.95})),i=new ee(this._trackGeo(new at(Jt*2,.18,18.4)),n);i.position.set(0,-.09,-8),i.receiveShadow=!0,this.scene.add(i);let r=this._trackMat(new Pe({color:9068856,roughness:.48,metalness:.04}));for(let d of[-1,1]){let f=new ee(this._trackGeo(new at(.035,.185,18.4)),r);f.position.set(d*(Jt+.015),-.092,-8),f.receiveShadow=!0,this.scene.add(f)}let a=this._trackMat(new Pe({color:7030050,roughness:.65})),o=this._trackGeo(new at(.18,.004,.024));for(let d=1;d<=6;d+=1){let f=-(d*50/300)*16.5;for(let g of[-1,1]){let _=new ee(o,a);_.position.set(g*(Jt-.11),.002,f),_.receiveShadow=!0,this.scene.add(_)}}let l=this._trackMat(new Pe({map:this.tex.slate.map,bumpMap:this.tex.slate.bumpMap,bumpScale:.014,roughness:.6,metalness:.08,envMapIntensity:.65})),c=new ee(this._trackGeo(new at(15,.72,21.5)),l);c.position.set(0,-.54,-8.3),c.receiveShadow=!0,this.scene.add(c);let h=this._trackMat(new Pe({color:854794,roughness:.9})),u=new ee(this._trackGeo(new vn(18,26)),h);u.rotation.x=Math.PI/2,u.position.set(0,4.65,-9.5),this.scene.add(u)}_buildShelvingAndProps(){let e=[this._trackGeo(rc(0)),this._trackGeo(rc(1)),this._trackGeo(rc(2))],t=this._trackGeo(new ut(.118,.118,.22,20,1,!0)),n=this._trackGeo(new ut(.038,.04,.055,16)),i=this._trackGeo(vg(1)),r=this._trackGeo(Mg()),a=this._trackGeo(new jn(.065,.014,10,18,Math.PI)),o=[this._trackMat(new Pe({color:2889481,roughness:.1,metalness:.15,envMapIntensity:1.45})),this._trackMat(new Pe({color:994587,roughness:.1,metalness:.15,envMapIntensity:1.45})),this._trackMat(new Pe({color:1250326,roughness:.1,metalness:.18,envMapIntensity:1.5}))],l=this.tex.sakeLabels.map(w=>this._trackMat(new Pe({map:w,roughness:.72,metalness:.02}))),c=this._trackMat(new Pe({color:12094266,roughness:.32,metalness:.72})),h=[this._trackMat(new Pe({color:15130579,roughness:.24,metalness:.05,envMapIntensity:1})),this._trackMat(new Pe({color:9189416,roughness:.26,metalness:.05,envMapIntensity:.95})),this._trackMat(new Pe({color:2045266,roughness:.22,metalness:.06,envMapIntensity:1.05})),this._trackMat(new Pe({color:2828583,roughness:.34,metalness:.08,envMapIntensity:.85}))],u=this._trackMat(new Pe({color:13135163,metalness:.88,roughness:.24,bumpMap:this.tex.copperBump,bumpScale:.008,envMapIntensity:1.35})),d=this._trackMat(new Pe({color:10187318,metalness:.82,roughness:.3})),f=this._trackMat(new Pe({color:1579291,metalness:.72,roughness:.36})),g=(w,T,P,I,x,y=1,A=0)=>{let L=new lt,U=new ee(e[I%3],o[x%3]);if(U.castShadow=!0,U.receiveShadow=!0,L.add(U),I%3===0){let k=new ee(t,l[x%3]);k.position.y=.22,L.add(k);let q=new ee(n,c);q.position.y=.73,L.add(q)}L.position.set(w,T,P),L.scale.setScalar(y),L.rotation.y=A,this.scene.add(L)},_=(w,T,P,I,x,y=1)=>{for(let A=0;A<I;A+=1){let L=new ee(i,h[(x+A)%h.length]);L.position.set(w,T+A*.095*y,P),L.scale.setScalar(y),L.castShadow=!0,L.receiveShadow=!0,this.scene.add(L)}},m=(w,T,P,I=1,x=0)=>{let y=new lt,A=new ee(r,u);A.castShadow=!0,A.receiveShadow=!0,y.add(A);for(let L of[-1,1]){let U=new ee(a,d);U.position.set(L*.29,.29,0),U.rotation.z=-L*Math.PI*.5,y.add(U)}y.position.set(w,T,P),y.scale.setScalar(I),y.rotation.y=x,this.scene.add(y)},p=this._trackGeo(new at(.065,3.65,.065)),M=this._trackGeo(new at(.95,.045,2.85)),b=[-2.2,-6.1,-10,-13.9];for(let w=0;w<b.length;w+=1){let T=b[w];for(let P of[-1,1]){let I=P*3.42;for(let A of[-.42,.42])for(let L of[-1.36,1.36]){let U=new ee(p,f);U.position.set(I+A,1.65,T+L),U.castShadow=!0,this.scene.add(U)}let x=[.68,1.54,2.4,3.22];for(let A of x){let L=new ee(M,f);L.position.set(I,A,T),L.receiveShadow=!0,this.scene.add(L)}let y=I-P*.14;for(let A=0;A<5;A+=1){let L=T-1.05+A*.52;g(y+(A%2*.12-.06),.7,L,(A+w)%3,(A+(P>0?1:0))%3,.96+A%2*.12,P*Math.PI*.48)}g(y,1.56,T-.85,2,(w+1)%3,1.25,P*Math.PI*.5),_(y,1.56,T-.12,4,w,1.05),_(y,1.56,T+.68,3,w+2,.95),m(y,2.42,T-.55,1.15,w*.7*P),m(y,2.42,T+.52,.95,(w*1.1+.4)*P)}}let v=-.18;g(-2.05,v,-1.6,0,0,1.05,.6),g(-2.22,v,-2.05,1,2,.92,.2),_(-2.08,v,-4.4,3,0,.92),m(-2.25,v,-7.8,.95,.4),g(-2.02,v,-11.4,0,1,1,.8),_(-2.12,v,-14.2,2,2,.96),_(2.08,v,-1.8,3,1,.95),g(2.15,v,-4.9,0,1,1.08,-.5),g(1.98,v,-5.35,1,0,.88,-.3),m(2.22,v,-9.2,1.05,-.5),g(2.06,v,-12.6,2,2,1.12,-.7),_(2.14,v,-15,3,3,.9)}_buildBackKitchen(){let e=this._trackMat(new Pe({map:this.tex.tile.map,bumpMap:this.tex.tile.bumpMap,bumpScale:.018,roughness:.38,metalness:.08,transparent:!0,opacity:1}));this.backWallMesh=new ee(this._trackGeo(new vn(20,8.2)),e),this.backWallMesh.position.set(0,2.6,zt),this.backWallMesh.receiveShadow=!0,this.scene.add(this.backWallMesh);let t=this._trackMat(new Pe({color:12370631,metalness:.78,roughness:.28,envMapIntensity:1.25})),n=this._trackMat(new Pe({color:3488061,metalness:.74,roughness:.38})),i=new ee(this._trackGeo(new at(7.6,.58,1.95)),t);i.position.set(0,3.38,zt+1.05),this.scene.add(i);let r=new ee(this._trackGeo(new ut(1.6,3.9,.65,4)),t);r.rotation.y=Math.PI*.25,r.scale.set(1.38,1,.42),r.position.set(0,3.95,zt+.95),this.scene.add(r);let a=new ee(this._trackGeo(new at(2.4,1.25,1.1)),t);a.position.set(0,4.75,zt+.8),this.scene.add(a);let o=new ee(this._trackGeo(new at(2.4,4.6,1.2)),t);o.position.set(5.4,2,zt+.65),this.scene.add(o);for(let w of[-.12,.12]){let T=new ee(this._trackGeo(new ut(.025,.025,1.2,10)),n);T.position.set(5.4+w,2.4,zt+1.32),this.scene.add(T)}let l=new ee(this._trackGeo(new ut(.024,.024,6.8,12)),n);l.rotation.z=Math.PI/2,l.position.set(0,2.95,zt+.55),this.scene.add(l);let c=this._trackMat(new Pe({color:13135163,metalness:.86,roughness:.24,bumpMap:this.tex.copperBump,bumpScale:.008})),h=this._trackGeo(new ut(.32,.28,.08,22)),u=this._trackGeo(new ut(.018,.022,.42,10));for(let w of[-3,-2,2,3]){let T=new ee(h,w<0?c:n);T.rotation.x=Math.PI/2,T.position.set(w,2.42,zt+.58),this.scene.add(T);let P=new ee(u,n);P.position.set(w,2.82,zt+.58),this.scene.add(P)}let d=new ee(this._trackGeo(new at(8.4,1.12,1.65)),n);d.position.set(0,.56,zt+1.05),this.scene.add(d);let f=this._trackGeo(new jn(.28,.024,8,20)),g=this._trackGeo(new jn(.21,.036,10,24)),_=this._trackGeo(new ut(.34,.33,.62,24)),m=this._trackMat(new yt({color:3333375,transparent:!0,opacity:.92,blending:Pt,depthWrite:!1})),p=[-2.55,-1.35,1.35,2.55];for(let w=0;w<p.length;w+=1){let T=p[w],P=zt+1.05,I=new ee(f,n);I.rotation.x=Math.PI/2,I.position.set(T,1.13,P),this.scene.add(I);let x=new ee(g,m);if(x.rotation.x=Math.PI/2,x.position.set(T,1.16,P),this.scene.add(x),this.burnerFlames.push(x),w===0||w===3){let y=new ee(_,t);y.position.set(T,1.48,P),this.scene.add(y);for(let A=0;A<3;A+=1){let L=this._trackMat(new bi({map:this.tex.steamSprite,color:15660799,transparent:!0,opacity:.2,depthWrite:!1})),U=new ls(L);U.position.set(T,1.9+A*.45,P),U.scale.set(.65,.65,1),this.scene.add(U),this.kitchenSteamSprites.push({sprite:U,baseX:T,baseZ:P,phase:w*1.7+A*2.1})}}}for(let w of[-2,2]){let T=new ni(2017535,4.5,9.5,1.6);T.position.set(w,1.45,zt+1.35),this.scene.add(T),this.burnerLights.push(T)}let M=this._trackGeo(new at(1,1,1)),b=this._trackMat(new Pe({map:this.tex.tile.map,color:10061952,emissive:5576722,emissiveIntensity:.4,roughness:.45})),v=this._trackMat(new Pe({color:2236192,emissive:2230278,emissiveIntensity:.25,roughness:.55,metalness:.3}));for(let w=0;w<28;w+=1){let T=new ee(M,w%3===0?b:v);T.visible=!1,this.scene.add(T),this.shardMeshes.push(T)}}_buildSculptedChef(){this.chefRoot=new lt,this.chefRoot.position.set(0,0,Vt),this.scene.add(this.chefRoot),this.chefBodyPivot=new lt,this.chefRoot.add(this.chefBodyPivot);let e=this._trackMat(new Pe({color:13936002,roughness:.55,metalness:.02})),t=this._trackMat(new Pe({map:this.tex.chefFace,roughness:.52,metalness:.02})),n=this._trackMat(new Pe({color:16052456,roughness:.78,metalness:.02}));this.chefCoatMat=n;let i=this._trackMat(new Pe({color:1448744,roughness:.82})),r=this._trackMat(new Pe({color:1381398,roughness:.62,metalness:.08})),a=this._trackMat(new Pe({color:15397110,metalness:.92,roughness:.14,emissive:2498592,emissiveIntensity:.25,envMapIntensity:1.6}));this.chefBladeMat=a;let o=this._trackMat(new Pe({color:10910802,roughness:.62})),l=this._trackMat(new Pe({color:1710620,metalness:.4,roughness:.35})),c=this._trackMat(new Pe({color:14198854,metalness:.88,roughness:.22})),h=[new O(0,0),new O(.56,0),new O(.5,.38),new O(.46,.72),new O(.58,1.18),new O(.62,1.42),new O(.42,1.56),new O(.18,1.6)],u=this._trackGeo(new en(h,28)),d=new ee(u,n);d.scale.set(1.06,1,.62),d.position.y=.2,d.castShadow=!0,d.receiveShadow=!0,this.chefBodyPivot.add(d);let f=this._trackGeo(new Mn(.24,18,14));for(let ne of[-1,1]){let fe=new ee(f,n);fe.position.set(ne*.62,1.54,.02),fe.castShadow=!0,this.chefBodyPivot.add(fe)}let g=new ee(this._trackGeo(new ut(.145,.175,.32,18)),e);g.position.set(0,1.82,.02),this.chefBodyPivot.add(g);let _=new lt,m=this._trackGeo(new ut(.55,.6,.68,24,1,!1,-Math.PI*.65,Math.PI*1.3)),p=new ee(m,i);p.scale.set(1.05,1,.65),p.position.set(0,.52,.02),_.add(p);let M=this._trackMat(new Pe({color:14209734,roughness:.8}));for(let ne of[-1,1]){let fe=new ee(this._trackGeo(new tn(.042,.52,6,12)),M);fe.position.set(ne*.1,1.46,.34),fe.rotation.z=ne*.36,_.add(fe)}this.chefBodyPivot.add(_);let b=new lt,v=this._trackMat(new Pe({color:16250874,roughness:.72}));for(let ne of[-1,1]){let fe=new ee(this._trackGeo(new tn(.048,.44,6,12)),v);fe.position.set(ne*.11,1.52,.34),fe.rotation.z=ne*.42,b.add(fe)}let w=new ee(this._trackGeo(new ut(.56,.68,.72,24)),i);w.scale.set(1.06,1,.66),w.position.set(0,.48,0),b.add(w),this.chefBodyPivot.add(b);let T=new lt,P=this._trackMat(new Pe({color:4991766,roughness:.78})),I=new ee(this._trackGeo(new ut(.52,.53,.28,24)),P);I.scale.set(1.06,1,.66),I.position.set(0,.82,0),T.add(I);for(let ne of[-1,1]){let fe=new ee(this._trackGeo(new tn(.045,.48,6,12)),P);fe.position.set(ne*.12,1.48,.34),fe.rotation.z=ne*.38,T.add(fe)}this.chefBodyPivot.add(T),this.chefHeadPivot=new lt,this.chefHeadPivot.position.set(0,2.18,.04),this.chefBodyPivot.add(this.chefHeadPivot);let x=this._trackGeo(new Mn(.34,32,24)),y=x.attributes.position;for(let ne=0;ne<y.count;ne+=1){let fe=y.getX(ne),J=y.getY(ne),K=y.getZ(ne),C=J<0?1+J*.42:1;y.setXYZ(ne,fe*.92*C,J*1.12,K*.96*(J<-.15?.92:1))}x.computeVertexNormals();let A=new ee(x,t);A.rotation.y=-Math.PI*.5,A.castShadow=!0,this.chefHeadPivot.add(A);let L=new ee(this._trackGeo(new tn(.032,.075,6,10)),e);L.position.set(0,-.02,.33),L.rotation.x=-.22,this.chefHeadPivot.add(L);let U=this._trackGeo(new Mn(.068,12,10));for(let ne of[-1,1]){let fe=new ee(U,e);fe.scale.set(.45,1.15,.72),fe.position.set(ne*.31,-.02,-.01),this.chefHeadPivot.add(fe)}let k=new lt,q=[new O(.32,0),new O(.35,.14),new O(.36,.32),new O(.33,.38),new O(0,.4)],H=new ee(this._trackGeo(new en(q,28)),this._trackMat(new Pe({color:16250352,roughness:.75})));H.position.y=.22,H.castShadow=!0,k.add(H);let te=new ee(this._trackGeo(new ut(.338,.328,.085,28)),this._trackMat(new Pe({color:5658716,roughness:.7})));te.position.y=.26,k.add(te),this.chefHeadPivot.add(k);let W=new lt,ce=new ee(this._trackGeo(new Mn(.355,24,18,0,Math.PI*2,0,Math.PI*.58)),r);ce.scale.set(.96,1.12,1),ce.position.y=.03,W.add(ce);for(let ne of[-1,1]){let fe=new ee(this._trackGeo(new tn(.085,.62,8,12)),r);fe.position.set(ne*.3,-.14,-.04),fe.rotation.z=ne*.12,W.add(fe)}let de=new ee(this._trackGeo(new tn(.24,.56,8,14)),r);de.scale.set(1.15,1,.55),de.position.set(0,-.18,-.22),W.add(de),this.chefHeadPivot.add(W);let xe=new lt,Fe=new ee(this._trackGeo(new Mn(.35,22,16,0,Math.PI*2,0,Math.PI*.52)),r);Fe.scale.set(.96,1.1,1),Fe.position.y=.04,xe.add(Fe);let Ze=new ee(this._trackGeo(new ut(.342,.342,.095,28,1,!0)),this._trackMat(new Pe({color:2759959,roughness:.78,side:Yt})));Ze.position.y=.16,xe.add(Ze);let Y=new lt,ae=new ee(this._trackGeo(ac(1.38,.105,!0)),a);ae.rotation.y=Math.PI*.5,ae.position.set(-.22,0,0),Y.add(ae);let ve=new ee(this._trackGeo(new ut(.032,.036,.26,12)),o);ve.rotation.z=Math.PI*.5,ve.position.set(-.34,0,0),Y.add(ve),Y.position.set(.18,-.16,.34),Y.rotation.z=.04,xe.add(Y),this.chefMouthBlade=Y,this.chefHeadPivot.add(xe);let oe=ne=>{let fe=new lt;fe.position.set(ne*.68,1.5,.06);let J=new ee(this._trackGeo(new tn(.155,.34,8,14)),n);J.position.set(0,-.22,.08),J.rotation.x=-.35,J.castShadow=!0,fe.add(J);let K=new ee(this._trackGeo(new tn(.105,.36,8,14)),e);K.position.set(-ne*.04,-.44,.34),K.rotation.x=-1.05,K.castShadow=!0,fe.add(K);let C=new ee(this._trackGeo(new Mn(.105,14,12)),e);return C.position.set(-ne*.06,-.52,.56),fe.add(C),this.chefBodyPivot.add(fe),fe},Ce=()=>{let ne=new lt,fe=new ee(this._trackGeo(new ut(.036,.04,.3,8)),o);fe.rotation.x=Math.PI*.5,fe.position.z=-.1,ne.add(fe);let J=new ee(this._trackGeo(new ut(.042,.042,.055,10)),l);J.rotation.x=Math.PI*.5,J.position.z=.06,ne.add(J);let K=new ee(this._trackGeo(ac(1.24,.145,!0)),a);return K.position.z=.08,K.castShadow=!0,ne.add(K),ne},qe=()=>{let ne=new lt,fe=new ee(this._trackGeo(new ut(.036,.04,.38,12)),i);fe.rotation.x=Math.PI*.5,fe.position.z=-.16,ne.add(fe);let J=new ee(this._trackGeo(new ut(.115,.115,.024,24)),c);J.rotation.x=Math.PI*.5,J.position.z=.04,ne.add(J);let K=new ee(this._trackGeo(ac(1.62,.095,!0)),a);return K.position.z=.05,K.castShadow=!0,ne.add(K),ne};this.chefRightArm=oe(1),this.chefRightKnife=Ce(),this.chefRightKnife.position.set(-.06,-.52,.62),this.chefRightArm.add(this.chefRightKnife),this.chefRightKatana=qe(),this.chefRightKatana.position.set(-.06,-.52,.62),this.chefRightKatana.visible=!1,this.chefRightArm.add(this.chefRightKatana),this.chefLeftArm=oe(-1),this.chefLeftKnife=Ce(),this.chefLeftKnife.position.set(.06,-.52,.62),this.chefLeftArm.add(this.chefLeftKnife),this.chefVariants={normal:{torso:_,head:k},hard:{torso:b,head:W},extreme:{torso:T,head:xe}}}_buildDynamicTofuAndPools(){this.tofuMat=this._trackMat(new Pe({map:this.tex.tofu.map,bumpMap:this.tex.tofu.bumpMap,bumpScale:.008,color:16183782,roughness:.45,metalness:0,emissive:2366740,emissiveIntensity:.22,vertexColors:!0,envMapIntensity:.55})),this.tofuGeo=this._trackGeo(new Rt),this.tofuMeshObj=new ee(this.tofuGeo,this.tofuMat),this.tofuMeshObj.castShadow=!0,this.tofuMeshObj.receiveShadow=!0,this.scene.add(this.tofuMeshObj);let e=this._trackMat(new yt({map:this.tex.shadowBlob,transparent:!0,opacity:.85,depthWrite:!1}));this.tofuShadowBlob=new ee(this._trackGeo(new vn(1,1)),e),this.tofuShadowBlob.rotation.x=-Math.PI/2,this.tofuShadowBlob.position.y=.003,this.scene.add(this.tofuShadowBlob);let t=this._trackGeo(new ds(1,24)),n=this._trackMat(new Pe({color:6045218,roughness:.08,metalness:.12,transparent:!0,opacity:.42,depthWrite:!1}));for(let c=0;c<28;c+=1){let h=new ee(t,n);h.rotation.x=-Math.PI/2,h.visible=!1,this.scene.add(h),this.stainPool.push(h)}for(let c=0;c<16;c+=1){let h=this._trackGeo(new Rt),u=this._trackMat(this.tofuMat.clone());u.transparent=!0;let d=new ee(h,u);d.castShadow=!0,d.visible=!1,this.scene.add(d),this.chunkPool.push({mesh:d,geo:h,mat:u,sourceRef:null})}let i=this._trackGeo(new at(1,1,1)),r=this._trackMat(new Pe({map:this.tex.tofu.map,bumpMap:this.tex.tofu.bumpMap,bumpScale:.006,color:16315369,roughness:.42,emissive:2235154,emissiveIntensity:.2}));for(let c=0;c<24;c+=1){let h=new ee(i,r);h.castShadow=!0,h.visible=!1,this.scene.add(h),this.defeatDicePool.push(h)}let a=this._trackGeo(new at(1,1,1));for(let c=0;c<8;c+=1){let h=this._trackMat(new yt({color:16739186,transparent:!0,opacity:.9,blending:Pt,depthWrite:!1})),u=this._trackMat(new yt({color:16726856,transparent:!0,opacity:.35,blending:Pt,depthWrite:!1})),d=this._trackMat(new yt({color:16777215,transparent:!0,opacity:.95,blending:Pt,depthWrite:!1})),f=this._trackMat(new yt({color:16768224,transparent:!0,opacity:.16,blending:Pt,depthWrite:!1})),g=new ee(a,h),_=new ee(a,u),m=new ee(a,d),p=new ee(a,f);g.visible=_.visible=m.visible=p.visible=!1,this.scene.add(g,_,m,p),this.telegraphPool.push({boardCore:g,boardGlow:_,airCore:m,airTracer:p})}for(let c=0;c<2;c+=1){let h=new lt,u=this._trackMat(new yt({color:16734822,transparent:!0,opacity:.92,blending:Pt,depthWrite:!1})),d=this._trackMat(new yt({color:16777215,transparent:!0,opacity:.94,blending:Pt,depthWrite:!1})),f=this._trackMat(new yt({color:16743300,transparent:!0,opacity:.85,blending:Pt,depthWrite:!1})),g=[new ee(a,u),new ee(a,u)],_=[],m=[],p=[];for(let M=0;M<5;M+=1)_.push(new ee(a,d));for(let M=0;M<5;M+=1)m.push(new ee(a,d));for(let M=0;M<4;M+=1)p.push(new ee(a,f));h.add(...g,..._,...m,...p),h.visible=!1,this.scene.add(h),this.cagePool.push({grp:h,rails:g,vBars:_,hBars:m,dBars:p})}for(let c=0;c<8;c+=1){let h=this._trackMat(new yt({color:16777215,transparent:!0,opacity:.95,blending:Pt,depthWrite:!1})),u=this._trackMat(new yt({color:16736878,transparent:!0,opacity:.55,blending:Pt,depthWrite:!1})),d=this._trackMat(new yt({color:16733280,transparent:!0,opacity:.92,blending:Pt,depthWrite:!1})),f=new ee(a,h),g=new ee(a,u),_=new ee(a,d);f.visible=g.visible=_.visible=!1,this.scene.add(f,g,_),this.arcPool.push({core:f,bloom:g,sear:_})}let o=this._trackMat(new Pe({color:16249576,roughness:.5}));for(let c=0;c<48;c+=1){let h=new ee(a,o);h.visible=!1,this.scene.add(h),this.crumbPool.push(h)}let l=this._trackMat(new yt({color:16765530,transparent:!0,opacity:.95,blending:Pt,depthWrite:!1}));for(let c=0;c<40;c+=1){let h=new ee(a,l);h.visible=!1,this.scene.add(h),this.sparkPool.push(h)}}_buildMisoSoupScene(){this.misoScene=new Si,this.misoScene.background=new He(591622),this.misoScene.fog=new os(591622,.09),this._envRT&&(this.misoScene.environment=this._envRT.texture),this.misoCamera=new St(44,16/9,.1,30),this.misoScene.add(new ps(16773336,2497040,.65));let e=new ms(16773332,16,14,Math.PI*.34,.55,1.4);e.position.set(1.4,4.4,1.8),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.bias=-5e-4,this.misoScene.add(e);let t=new ni(16764820,2.2,8,1.5);t.position.set(-2.2,1.8,-1.8),this.misoScene.add(t);let n=this._trackMat(new Pe({map:this.tex.hinoki.map,bumpMap:this.tex.hinoki.bumpMap,bumpScale:.01,roughness:.36,metalness:.02})),i=new ee(this._trackGeo(new at(8.6,.16,8.6)),n);i.position.y=-.08,i.receiveShadow=!0,this.misoScene.add(i);let{outerGeo:r,innerGeo:a}=Sg();this._trackGeo(r),this._trackGeo(a);let o=this._trackMat(new Pe({color:1117709,roughness:.14,metalness:.12,envMapIntensity:1.5})),l=this._trackMat(new Pe({color:10166038,roughness:.16,metalness:.08,envMapIntensity:1.3})),c=new lt,h=new ee(r,o);h.castShadow=!0,h.receiveShadow=!0;let u=new ee(a,l);u.receiveShadow=!0,c.add(h,u),c.scale.set(1.04,1.06,1.04),this.misoScene.add(c);let d=this._trackMat(new Pe({map:this.tex.misoBroth,roughness:.18,metalness:.06,envMapIntensity:1.2}));this.misoBrothMesh=new ee(this._trackGeo(new ds(.91,40)),d),this.misoBrothMesh.rotation.x=-Math.PI/2,this.misoBrothMesh.position.y=.5,this.misoBrothMesh.receiveShadow=!0,this.misoScene.add(this.misoBrothMesh);let f=this._trackGeo(new at(1,1,1)),g=this._trackMat(new Pe({map:this.tex.tofu.map,bumpMap:this.tex.tofu.bumpMap,bumpScale:.006,color:16512748,roughness:.36,emissive:2366482,emissiveIntensity:.18}));for(let w=0;w<16;w+=1){let T=new ee(f,g);T.castShadow=!0,T.visible=!1,this.misoScene.add(T),this.misoCubePool.push(T)}let _=this._trackGeo(new jn(.036,.011,8,16)),m=this._trackMat(new Pe({color:3903022,roughness:.32})),p=this._trackGeo(new at(.16,.012,.09)),M=this._trackMat(new Pe({color:1452824,roughness:.28}));for(let w=0;w<12;w+=1){let T=w/12*Math.PI*2+.35,P=.22+w%3*.21;if(w%3===0){let I=new ee(p,M);I.position.set(Math.cos(T)*P,.506,Math.sin(T)*P),I.rotation.set(.05,T,-.04),this.misoScene.add(I)}else{let I=new ee(_,m);I.rotation.x=Math.PI/2,I.position.set(Math.cos(T)*P,.512,Math.sin(T)*P),this.misoScene.add(I)}}let b=this._trackGeo(new ut(.011,.022,2.35,12)),v=this._trackMat(new Pe({color:9396790,roughness:.42}));for(let w of[-.055,.055]){let T=new ee(b,v);T.rotation.z=Math.PI/2,T.rotation.y=.14,T.position.set(.08,.72,.68+w),T.castShadow=!0,this.misoScene.add(T)}for(let w=0;w<16;w+=1){let T=this._trackMat(new bi({map:this.tex.steamSprite,color:16775406,transparent:!0,opacity:0,depthWrite:!1})),P=new ls(T);P.visible=!1,this.misoScene.add(P),this.misoSteamPool.push(P)}}_uploadPolyToGeometry(e,t){if(!t||t.vertexCount<=0){e.setDrawRange(0,0);return}let n=t.vertexCount,i=t.vertices,r=e.getAttribute("position");if(!r||r.count<n){let f=Math.max(n,256);e.setAttribute("position",new bt(new Float32Array(f*3),3)),e.setAttribute("normal",new bt(new Float32Array(f*3),3)),e.setAttribute("uv",new bt(new Float32Array(f*2),2)),e.setAttribute("color",new bt(new Float32Array(f*3),3)),r=e.getAttribute("position")}let a=e.getAttribute("normal"),o=e.getAttribute("uv"),l=e.getAttribute("color"),c=r.array,h=a.array,u=o.array,d=l.array;for(let f=0;f<n;f+=1){let g=f*9,_=f*3,m=f*2;c[_]=i[g],c[_+1]=i[g+1],c[_+2]=i[g+2],h[_]=i[g+3],h[_+1]=i[g+4],h[_+2]=i[g+5],u[m]=i[g+6],u[m+1]=i[g+7];let p=i[g+8]>.5?1.04:.98;d[_]=p,d[_+1]=p*.99,d[_+2]=p*.97}r.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0,l.needsUpdate=!0,e.setDrawRange(0,n),e.computeBoundingSphere()}resize(e,t,n=1){if(!this.canvas||!this.renderer)return;let i=Math.max(1,Number(e)||1280),r=Math.max(1,Number(t)||720),a=Math.min(2,Math.max(1,Number(n)||1));this.renderer.setPixelRatio(a),this.renderer.setSize(i,r,!1),this.lastAspect=i/r}render(e){if(!this.renderer||this.disposed)return;let t=this.renderer.getSize(new O),n=t.x/Math.max(1,t.y);if(this.lastAspect=n,e.state==="defeat"&&e.resultTimer>=.95){this._renderMisoSoupScene(e,n);return}this._renderKitchenScene(e,n)}_renderKitchenScene(e,t){let n=t>=1.15,i=e.tofuZ||0,r=e.ultimateBlend||0;this.scene.background.setRGB(.028+r*.1,.024-r*.012,.02-r*.01),this.scene.fog.color.copy(this.scene.background),this.ledMat.color.setRGB(1,.97-r*.45,.92-r*.55),this.ledHaloMat.color.setRGB(1,.92-r*.5,.8-r*.52);let a=Math.sin(e.time*62)*.065*e.shake,o=Math.cos(e.time*74)*.048*e.shake,l=e.tofuX*.16+a,c=1.48+o,h=i+2.55,u=e.tofuX*.1,d=.55,f=i-5.5;if(e.state==="title")l=Math.sin(e.time*.35)*.18,c=1.48,h=2.55,u=0,d=.52,f=-5.5;else if(e.state==="victory"){let m=Math.min(1,e.resultTimer*.85);l=.75*Math.sin(m*1.2)+a,c=1.44+o,h=i+2.45-m*.55,u=0,d=1.35,f=Vt}let g=n?46:54;this.lastFovDeg=g,(this.camera.fov!==g||Math.abs(this.camera.aspect-t)>1e-4)&&(this.camera.fov=g,this.camera.aspect=t,this.camera.updateProjectionMatrix()),this.camera.position.set(l,c,h),this.camera.lookAt(u,d,f),this.keyLight.position.set(.45,5.4,i+.8),this.keyTarget.position.set(0,0,i-2.2),this.keyLight.color.setRGB(1,.95-r*.35,.86-r*.42),this.fillLight.position.set(e.tofuX*.4,1.55,i+1.65);let _=.88+.12*Math.sin(e.time*19);for(let m=0;m<this.burnerFlames.length;m+=1){let p=this.burnerFlames[m],M=_*(.95+.05*Math.sin(e.time*25+m*1.7));p.scale.set(M,M,1+.15*Math.sin(e.time*31+m))}for(let m=0;m<this.burnerLights.length;m+=1)this.burnerLights[m].intensity=4.2+.8*_;for(let m=0;m<this.kitchenSteamSprites.length;m+=1){let p=this.kitchenSteamSprites[m],M=(e.time*.42+p.phase)%1;p.sprite.position.set(p.baseX+Math.sin(e.time*1.4+p.phase)*.18,1.82+M*1.35,p.baseZ);let b=.45+M*.85;p.sprite.scale.set(b,b,1),p.sprite.material.opacity=Math.sin(M*Math.PI)*.22}if(this.backWallMesh.visible=r<.92,this.backWallMesh.material.opacity=1-r*.72,e.kitchenShards)for(let m=0;m<this.shardMeshes.length;m+=1){let p=this.shardMeshes[m],M=e.kitchenShards[m];if(!M||r<=.04){p.visible=!1;continue}p.visible=!0,p.position.set(M.baseX+M.driftX*r*2.2,M.baseY+M.driftY*r*1.8,M.baseZ+M.driftZ*r*1.6),p.rotation.set(e.time*M.rotSpeedX*r,e.time*M.rotSpeedY*r,e.time*M.rotSpeedX*.5*r),p.scale.set(M.sx,M.sy,M.sz)}if(this._updateChef(e),e.state==="defeat"){this.tofuMeshObj.visible=!1,this.tofuShadowBlob.visible=!1;for(let m=0;m<this.defeatDicePool.length;m+=1){let p=this.defeatDicePool[m],M=e.defeatDice[m];if(!M){p.visible=!1;continue}p.visible=!0,p.position.set(M.x,M.y,M.z),p.rotation.set(M.rx,M.ry,M.rz),p.scale.setScalar(M.size)}}else{for(let I=0;I<this.defeatDicePool.length;I+=1)this.defeatDicePool[I].visible=!1;this.tofuMeshObj.visible=!0,this._uploadPolyToGeometry(this.tofuGeo,e.tofuMesh);let m=e.tofuX,p=0,M=i,b=0,v=e.tofuTilt;if(e.state==="victory"){let I=Math.min(1,e.resultTimer/.42),x=1-Math.pow(1-I,2);if(e.resultTimer<=.42)m=e.tofuX*(1-x),p=x*1.85+Math.sin(I*Math.PI)*.45,M=i+(Vt+.35-i)*x,b=-I*Math.PI*1.4;else{let y=Math.min(1.5,e.resultTimer-.42);m=y*.25,p=Math.max(.22,1.85-y*y*1.2),M=Vt+.35+y*.7,b=-Math.PI*1.4-y*2}}this.tofuMeshObj.position.set(m,p,M),this.tofuMeshObj.rotation.set(b,0,v);let w=e.tofuBounds,T=Math.max(.25,(w.maxX-w.minX)*1.45),P=Math.max(.25,(w.maxZ-w.minZ)*1.45);this.tofuShadowBlob.visible=p<.45,this.tofuShadowBlob.position.set(m+w.cx,.004,M+w.cz),this.tofuShadowBlob.scale.set(T,P,1),this.tofuShadowBlob.material.opacity=Math.max(0,.85*(1-p*2))}for(let m=0;m<this.stainPool.length;m+=1){let p=this.stainPool[m],M=e.waterStains[m];if(!M||M.z>h){p.visible=!1;continue}p.visible=!0,p.position.set(M.x,.003,M.z),p.scale.setScalar(M.r)}for(let m=0;m<this.chunkPool.length;m+=1){let p=this.chunkPool[m],M=e.chunks[m];if(!M){p.mesh.visible=!1,p.sourceRef=null;continue}p.sourceRef!==M.mesh&&(this._uploadPolyToGeometry(p.geo,M.mesh),p.sourceRef=M.mesh),p.mesh.visible=!0,p.mesh.position.set(M.x,M.y,M.z),p.mesh.rotation.set(M.rx,M.ry,M.rz),p.mat.opacity=Math.max(0,Math.min(1,M.life/.55))}this._updateSlashesAndCages(e),this._updateSlashArcs(e),this._updateParticles(e),this.renderer.render(this.scene,this.camera)}_updateChef(e){let t=e.difficulty,n=e.state==="victory"&&e.koImpactPlayed?Math.min(1.15,(e.resultTimer-.42)*2.6):0,i=Math.sin(e.time*2.8)*.025;t==="hard"?this.chefCoatMat.color.setHex(1779274):t==="extreme"?this.chefCoatMat.color.setHex(1710620):this.chefCoatMat.color.setHex(16052456);for(let h of["normal","hard","extreme"]){let u=h===t;this.chefVariants[h].torso.visible=u,this.chefVariants[h].head.visible=u}this.chefBodyPivot.position.set(0,i,-n*.35),this.chefBodyPivot.rotation.x=-n*.58,this.chefHeadPivot.rotation.x=-n*.42;let r=e.chefAnim.swingTimer>0?Math.sin(e.chefAnim.swingTimer/.22*Math.PI):0,a=t==="normal"&&e.chefAnim.dualKnives||t==="extreme",o=e.chefAnim.swingSide>=0?r:r*.25,l=e.chefAnim.swingSide<0?r:r*.25;this.chefRightArm.rotation.set(-o*1.45,0,-.1+o*.22),this.chefLeftArm.rotation.set(-l*1.45,0,.1-l*.22),this.chefRightKnife.visible=t!=="hard",this.chefRightKatana.visible=t==="hard",this.chefLeftKnife.visible=a;let c=Math.max(e.chefAnim.glint,e.ultimateBlend*.85);this.chefBladeMat.emissive.setRGB(.18+c*.45,.14+c*.22,.14+c*.18)}_updateSlashesAndCages(e){let t=0,n=0,i=e.tofuZ||0,r=Math.max(4.5,Math.abs(Vt-i)+1.5),a=(i+1.2+Vt)*.5,o=.88+.12*Math.sin(e.time*26);for(let l=0;l<e.activeSlashes.length;l+=1){let c=e.activeSlashes[l];if(c.isCage){if(n>=this.cagePool.length)continue;let h=this.cagePool[n++],u=c.halfW||Jt*.42,d=c.currentZ,f=1.15,g=.45;h.grp.visible=!0,h.rails[0].position.set(c.x-u,.012,a),h.rails[0].scale.set(.032,.008,r),h.rails[1].position.set(c.x+u,.012,a),h.rails[1].scale.set(.032,.008,r);for(let m=0;m<5;m+=1){let p=c.x-u+m/4*(u*2);h.vBars[m].position.set(p,f*.5+.04,d),h.vBars[m].scale.set(.018,f,.02)}for(let m=0;m<5;m+=1){let p=.06+m/4*f;h.hBars[m].position.set(c.x,p,d),h.hBars[m].scale.set(u*2,.018,.02)}let _=[[-1,.06],[1,.06],[-1,f+.06],[1,f+.06]];for(let m=0;m<4;m+=1)h.dBars[m].position.set(c.x+_[m][0]*u,_[m][1],d-g*.5),h.dBars[m].scale.set(.022,.022,g)}else{if(t>=this.telegraphPool.length)continue;let h=this.telegraphPool[t++],u=Math.max(0,Math.min(1,c.elapsed/Math.max(.05,c.telegraph))),d=Math.atan2(c.ny,c.nx),f=c.iaido?6477055:16735846,g=c.iaido?3056895:16723517;h.boardCore.visible=!0,h.boardCore.material.color.setHex(f),h.boardCore.material.opacity=(c.phantom?.5+u*.45:.65+u*.35)*o,h.boardCore.position.set(c.x,.012,a),h.boardCore.scale.set(.02+u*.018,.006,r),h.boardGlow.visible=!0,h.boardGlow.material.color.setHex(g),h.boardGlow.material.opacity=(.28+u*.25)*o,h.boardGlow.position.set(c.x,.008,a),h.boardGlow.scale.set(.085+u*.045,.004,r),c.phantom?(h.airCore.visible=!1,h.airTracer.visible=!1):(h.airCore.visible=!0,h.airCore.material.color.setHex(c.iaido?12513535:16777215),h.airCore.material.opacity=(.58+u*.42)*o,h.airCore.position.set(c.x,c.y+.24,i),h.airCore.rotation.set(0,0,d),h.airCore.scale.set(.011,2.7,.016),h.airTracer.visible=!0,h.airTracer.material.color.setHex(c.iaido?8444159:16765142),h.airTracer.material.opacity=.08+u*.08,h.airTracer.position.set(c.x,c.y+.24,a),h.airTracer.rotation.set(0,0,d),h.airTracer.scale.set(.008,1.9,r))}}for(let l=t;l<this.telegraphPool.length;l+=1){let c=this.telegraphPool[l];c.boardCore.visible=c.boardGlow.visible=c.airCore.visible=c.airTracer.visible=!1}for(let l=n;l<this.cagePool.length;l+=1)this.cagePool[l].grp.visible=!1}_updateSlashArcs(e){for(let t=0;t<this.arcPool.length;t+=1){let n=this.arcPool[t],i=e.slashArcs[t];if(!i){n.core.visible=n.bloom.visible=n.sear.visible=!1;continue}let r=Math.max(0,Math.min(1,i.life/i.maxLife)),a=Math.atan2(i.ny,i.nx),o=i.z??0;n.core.visible=!0,n.core.position.set(i.x,i.y+.24,o),n.core.rotation.set(0,0,a),n.core.scale.set(.055*r+.015,3.4,2.3),n.core.material.opacity=r*.96,n.bloom.visible=!0,n.bloom.position.set(i.x,i.y+.24,o),n.bloom.rotation.set(0,0,a),n.bloom.scale.set(.18*r+.04,3.6,2.5),n.bloom.material.opacity=r*.58,n.sear.visible=!0,n.sear.position.set(i.x,.018,o-1.4),n.sear.scale.set(.11*r+.025,.016,4.8),n.sear.material.opacity=r*.92}}_updateParticles(e){let t=0,n=0;for(let i=0;i<e.particles.length;i+=1){let r=e.particles[i],a=Math.max(0,Math.min(1,r.life/r.maxLife));if(r.kind==="spark"){if(n>=this.sparkPool.length)continue;let o=this.sparkPool[n++];o.visible=!0,o.position.set(r.x,r.y,r.z),o.rotation.set(r.life*5,r.life*4,0),o.scale.setScalar(r.size*a*1.4)}else if(r.kind!=="steam"){if(t>=this.crumbPool.length)continue;let o=this.crumbPool[t++];o.visible=!0,o.position.set(r.x,r.y,r.z),o.rotation.set(r.life*4,r.life*3,0),o.scale.setScalar(r.size*a)}}for(let i=t;i<this.crumbPool.length;i+=1)this.crumbPool[i].visible=!1;for(let i=n;i<this.sparkPool.length;i+=1)this.sparkPool[i].visible=!1}_renderMisoSoupScene(e,t){let n=e.resultTimer-.95,i=n*.34;Math.abs(this.misoCamera.aspect-t)>1e-4&&(this.misoCamera.aspect=t,this.misoCamera.updateProjectionMatrix()),this.misoCamera.position.set(Math.sin(i)*2.75,2.28,Math.cos(i)*2.75),this.misoCamera.lookAt(0,.3,0),this.misoBrothMesh&&(this.misoBrothMesh.rotation.z=n*.14);for(let a=0;a<this.misoCubePool.length;a+=1){let o=this.misoCubePool[a],l=e.misoCubes[a];if(!l){o.visible=!1;continue}let c=Math.sin(n*2.4+l.phase)*.022;o.visible=!0,o.position.set(l.x,.505+c,l.z),o.rotation.set(c*3,l.rot+n*.22,c*2),o.scale.setScalar(l.size)}let r=0;for(let a=0;a<e.particles.length&&r<this.misoSteamPool.length;a+=1){let o=e.particles[a];if(o.kind!=="steam")continue;let l=this.misoSteamPool[r++],c=Math.max(0,Math.min(1,o.life/o.maxLife));l.visible=!0,l.position.set(o.x,o.y+.18,o.z);let h=.28+(1-c)*.65;l.scale.set(h,h,1),l.material.opacity=Math.sin(c*Math.PI)*.28}for(let a=r;a<this.misoSteamPool.length;a+=1)this.misoSteamPool[a].visible=!1;this.renderer.render(this.misoScene,this.misoCamera)}destroy(){if(!this.disposed){this.disposed=!0;for(let e=0;e<this._geometries.length;e+=1)this._geometries[e]?.dispose?.();this._geometries.length=0;for(let e=0;e<this._materials.length;e+=1)this._materials[e]?.dispose?.();this._materials.length=0;for(let e=0;e<this._textures.length;e+=1)this._textures[e]?.dispose?.();this._textures.length=0,this._envRT&&(this._envRT.dispose(),this._envRT=null),this.renderer&&(this.renderer.dispose(),this.renderer=null)}}};function bg(){let s=document.getElementById("gl-canvas");s&&s.parentNode&&s.parentNode.removeChild(s);let e=document.getElementById("hud-canvas");e&&e.parentNode&&e.parentNode.removeChild(e);let t=document.createElement("canvas");t.id="gl-canvas";let n=document.createElement("canvas");n.id="hud-canvas",document.body.appendChild(t),document.body.appendChild(n);let i=n.getContext("2d");return{glCanvas:t,hudCanvas:n,hudCtx:i}}function Eg(s,e){let t=gc(s,e);if(!t||typeof document>"u")return t;try{let n=document.createElement("a");n.href=t,n.download=`tofu-slasher-3d-${Math.round(e.score)}.png`,document.body.appendChild(n),n.click(),document.body.removeChild(n)}catch{}return t}async function Tg(){let s=new xr;await s.init(),s.gameLoadingStart();let{glCanvas:e,hudCanvas:t,hudCtx:n}=bg(),i=new _r(!0),r=new Mr(s),a=new Sr({},i,r,s),o=new Mo(e),l=new yr(t,n,window.innerWidth,window.innerHeight,window.devicePixelRatio);i.setSdkMuted(s.sdkMuted);let c=s.onMuteSettingChange(x=>{i.setSdkMuted(x)}),h=()=>{let x=Math.max(320,window.innerWidth||1280),y=Math.max(400,window.innerHeight||720),A=Math.min(2,Math.max(1,Number(window.devicePixelRatio)||1));o.resize(x,y,A),l.resize(x,y,A)};h();try{let x=await r.loadState();x&&x.ok&&x.state&&a.applySavedState(x.state)}catch{}let u=!1,d=0,f=(x,y)=>{let A=t.getBoundingClientRect(),L=A.width||window.innerWidth||1280,U=A.height||window.innerHeight||720;return{x:x-A.left,y:y-A.top,normX:(x-A.left)/L*2-1,width:L,height:U}},g=x=>{if(!x||a.adBusy)return!1;switch(i.unlock(),x.id){case"mute":return a.toggleMute(),!0;case"lang":return a.toggleLanguage(),!0;case"mode":return a.setDifficulty(x.payload),!0;case"start":return a.startRun({difficulty:a.difficulty,practiceStartCm:0}),!0;case"play_again":return a.requestPlayAgainWithAd(),!0;case"revive_ad":return a.requestReviveAd(),!0;case"double_score_ad":return a.requestDoubleScoreAd(),!0;case"leaderboard":return a.openModal("leaderboard"),!0;case"practice":return a.openModal("practice"),!0;case"practice_jump":return a.startRun({difficulty:a.difficulty,practiceStartCm:Number(x.payload)||50}),!0;case"close_modal":return a.closeModal(),!0;case"home":return a.returnToTitle(),!0;case"share":return Eg(e,a),!0;default:return!1}},_=x=>{i.unlock();let y=f(x.clientX,x.clientY),A=l.hitTest(y.x,y.y);A&&g(A)||a.state==="playing"&&!a.modal&&!a.adPaused&&(u=!0,d=x.clientX,a.setTargetFromNormalizedX(y.normX))},m=x=>{if(a.state!=="playing"||a.modal||a.adPaused)return;let y=t.getBoundingClientRect(),A=y.width||window.innerWidth||1280;if(u){let L=(x.clientX-d)/A;d=x.clientX,a.nudgeTargetX(L)}else if(x.pointerType==="mouse"){let L=(x.clientX-y.left)/A*2-1;a.setTargetFromNormalizedX(L)}},p=()=>{u=!1},M=x=>{let y=x.code||x.key;(y==="ArrowLeft"||y==="ArrowRight"||y==="ArrowUp"||y==="ArrowDown"||y==="Space")&&x.preventDefault(),!(a.adPaused||a.adBusy)&&(a.keys.add(y),y==="KeyM"?a.toggleMute():(y==="Space"||y==="Enter")&&!a.modal?(i.unlock(),a.state==="title"?a.startRun({difficulty:a.difficulty,practiceStartCm:0}):(a.state==="victory"||a.state==="defeat")&&a.requestPlayAgainWithAd()):y==="Escape"&&a.modal&&a.closeModal())},b=x=>{a.keys.delete(x.code||x.key)},v=()=>{let x=typeof document<"u"&&document.hidden;i.setHiddenMuted(x),x?(a.keys.clear(),a.state==="playing"&&s.gameplayStop()):a.state==="playing"&&!a.modal&&!a.adPaused&&s.gameplayStart()};t.addEventListener("pointerdown",_),window.addEventListener("pointermove",m),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p),window.addEventListener("keydown",M,{passive:!1}),window.addEventListener("keyup",b),window.addEventListener("resize",h),document.addEventListener("visibilitychange",v),o.render(a),l.render(a),s.gameLoadingFinished();let w=!1,T=0,P=0,I=x=>{if(w)return;let y=typeof x=="number"&&Number.isFinite(x)?x:0,A=P>0?Math.min(.1,Math.max(0,(y-P)/1e3)):1/60;P=y,a.update(A),o.render(a),l.render(a),T=requestAnimationFrame(I)};return T=requestAnimationFrame(I),()=>{w=!0,T&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(T),T=0),c(),t.removeEventListener("pointerdown",_),window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p),window.removeEventListener("keydown",M),window.removeEventListener("keyup",b),window.removeEventListener("resize",h),document.removeEventListener("visibilitychange",v),i.dispose(),r.dispose(),s.dispose(),o.destroy()}}typeof window<"u"&&typeof document<"u"&&Tg();export{Tg as bootGame};
