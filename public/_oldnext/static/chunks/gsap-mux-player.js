"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[640],{6640:(a_,vE,Qo)=>{let qu,Zo;Qo.d(vE,{Ay:()=>Q1});var lt=Qo(2115),EE=Object.create,Ku=Object.defineProperty,bE=Object.getOwnPropertyDescriptor,gE=Object.getOwnPropertyNames,fE=Object.getPrototypeOf,_E=Object.prototype.hasOwnProperty,$u=function(e,t){return function(){return e&&(t=e(e=0)),t}},Fe=function(e,t){return function(){return t||e((t={exports:{}}).exports,t),t.exports}},yE=function(e,t,i,a){if(t&&typeof t=="object"||typeof t=="function")for(var r,n=gE(t),s=0,o=n.length;s<o;s++)r=n[s],_E.call(e,r)||r===i||Ku(e,r,{get:(function(l){return t[l]}).bind(null,r),enumerable:!(a=bE(t,r))||a.enumerable});return e},Ge=function(e,t,i){return i=e!=null?EE(fE(e)):{},yE(!t&&e&&e.__esModule?i:Ku(i,"default",{value:e,enumerable:!0}),e)},dt=Fe(function(e,t){t.exports=typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{}});function wi(e,t){return t!=null&&typeof Symbol!="undefined"&&t[Symbol.hasInstance]?!!t[Symbol.hasInstance](e):wi(e,t)}var Si=$u(function(){Si()});function Yu(e){return e&&typeof Symbol!="undefined"&&e.constructor===Symbol?"symbol":typeof e}var Gu=$u(function(){}),ju=Fe(function(e,t){var i=Array.prototype.slice;t.exports=function(a,r){for(("length"in a)||(a=[a]),a=i.call(a);a.length;){var n=a.shift(),s=r(n);if(s)return s;n.childNodes&&n.childNodes.length&&(a=i.call(n.childNodes).concat(a))}}}),TE=Fe(function(e,t){function i(a,r){if(!wi(this,i))return new i(a,r);this.data=a,this.nodeValue=a,this.length=a.length,this.ownerDocument=r||null}Si(),t.exports=i,i.prototype.nodeType=8,i.prototype.nodeName="#comment",i.prototype.toString=function(){return"[object Comment]"}}),AE=Fe(function(e,t){function i(a,r){if(!wi(this,i))return new i(a);this.data=a||"",this.length=this.data.length,this.ownerDocument=r||null}Si(),t.exports=i,i.prototype.type="DOMTextNode",i.prototype.nodeType=3,i.prototype.nodeName="#text",i.prototype.toString=function(){return this.data},i.prototype.replaceData=function(a,r,n){var s=this.data,o=s.substring(0,a),l=s.substring(a+r,s.length);this.data=o+n+l,this.length=this.data.length}}),Qu=Fe(function(e,t){t.exports=function(i){var a=this,r=i.type;i.target||(i.target=a),a.listeners||(a.listeners={});var n=a.listeners[r];if(n)return n.forEach(function(s){i.currentTarget=a,typeof s=="function"?s(i):s.handleEvent(i)});a.parentNode&&a.parentNode.dispatchEvent(i)}}),Zu=Fe(function(e,t){t.exports=function(i,a){this.listeners||(this.listeners={}),this.listeners[i]||(this.listeners[i]=[]),this.listeners[i].indexOf(a)===-1&&this.listeners[i].push(a)}}),zu=Fe(function(e,t){t.exports=function(i,a){if(this.listeners&&this.listeners[i]){var r=this.listeners[i],n=r.indexOf(a);n!==-1&&r.splice(n,1)}}}),kE=Fe(function(e,t){Gu(),t.exports=function n(s){switch(s.nodeType){case 3:return r(s.data);case 8:return"<!--"+s.data+"-->";default:var o,l,d;return l=[],d=(o=s).tagName,o.namespaceURI==="http://www.w3.org/1999/xhtml"&&(d=d.toLowerCase()),l.push("<"+d+(function(u){var c=[];for(var m in u)(function(v,T){var A=Yu(v[T]);return T==="style"&&Object.keys(v.style).length>0||v.hasOwnProperty(T)&&(A==="string"||A==="boolean"||A==="number")&&T!=="nodeName"&&T!=="className"&&T!=="tagName"&&T!=="textContent"&&T!=="innerText"&&T!=="namespaceURI"&&T!=="innerHTML"})(u,m)&&c.push({name:m,value:u[m]});for(var p in u._attributes)for(var b in u._attributes[p]){var g=u._attributes[p][b],E=(g.prefix?g.prefix+":":"")+b;c.push({name:E,value:g.value})}return u.className&&c.push({name:"class",value:u.className}),c.length?a(c):""})(o)+(function(u){var c=u.dataset,m=[];for(var p in c)m.push({name:"data-"+p,value:c[p]});return m.length?a(m):""})(o)),i.indexOf(d)>-1?l.push(" />"):(l.push(">"),o.childNodes.length?l.push.apply(l,o.childNodes.map(n)):o.textContent||o.innerText?l.push(r(o.textContent||o.innerText)):o.innerHTML&&l.push(o.innerHTML),l.push("</"+d+">")),l.join("")}};var i=["area","base","br","col","embed","hr","img","input","keygen","link","menuitem","meta","param","source","track","wbr"];function a(n){var s=[];return n.forEach(function(o){var l=o.name,d=o.value;l==="style"&&(d=(function(u){if(typeof u=="string")return u;var c="";return Object.keys(u).forEach(function(m){var p=u[m];m=m.replace(/[A-Z]/g,function(b){return"-"+b.toLowerCase()}),c+=m+":"+p+";"}),c})(d)),s.push(l+'="'+r(d).replace(/"/g,"&quot;")+'"')}),s.length?" "+s.join(" "):""}function r(n){var s="";return typeof n=="string"?s=n:n&&(s=n.toString()),s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}}),Xu=Fe(function(e,t){Si();var i=ju(),a=Qu(),r=Zu(),n=zu(),s=kE(),o="http://www.w3.org/1999/xhtml";function l(d,u,c){if(!wi(this,l))return new l(d);var m=c===void 0?o:c||null;this.tagName=m===o?String(d).toUpperCase():d,this.nodeName=this.tagName,this.className="",this.dataset={},this.childNodes=[],this.parentNode=null,this.style={},this.ownerDocument=u||null,this.namespaceURI=m,this._attributes={},this.tagName==="INPUT"&&(this.type="text")}t.exports=l,l.prototype.type="DOMElement",l.prototype.nodeType=1,l.prototype.appendChild=function(d){return d.parentNode&&d.parentNode.removeChild(d),this.childNodes.push(d),d.parentNode=this,d},l.prototype.replaceChild=function(d,u){d.parentNode&&d.parentNode.removeChild(d);var c=this.childNodes.indexOf(u);return u.parentNode=null,this.childNodes[c]=d,d.parentNode=this,u},l.prototype.removeChild=function(d){var u=this.childNodes.indexOf(d);return this.childNodes.splice(u,1),d.parentNode=null,d},l.prototype.insertBefore=function(d,u){d.parentNode&&d.parentNode.removeChild(d);var c=u==null?-1:this.childNodes.indexOf(u);return c>-1?this.childNodes.splice(c,0,d):this.childNodes.push(d),d.parentNode=this,d},l.prototype.setAttributeNS=function(d,u,c){var m=null,p=u,b=u.indexOf(":");b>-1&&(m=u.substr(0,b),p=u.substr(b+1)),this.tagName==="INPUT"&&u==="type"?this.type=c:(this._attributes[d]||(this._attributes[d]={}))[p]={value:c,prefix:m}},l.prototype.getAttributeNS=function(d,u){var c=this._attributes[d],m=c&&c[u]&&c[u].value;return this.tagName==="INPUT"&&u==="type"?this.type:typeof m!="string"?null:m},l.prototype.removeAttributeNS=function(d,u){var c=this._attributes[d];c&&delete c[u]},l.prototype.hasAttributeNS=function(d,u){var c=this._attributes[d];return!!c&&u in c},l.prototype.setAttribute=function(d,u){return this.setAttributeNS(null,d,u)},l.prototype.getAttribute=function(d){return this.getAttributeNS(null,d)},l.prototype.removeAttribute=function(d){return this.removeAttributeNS(null,d)},l.prototype.hasAttribute=function(d){return this.hasAttributeNS(null,d)},l.prototype.removeEventListener=n,l.prototype.addEventListener=r,l.prototype.dispatchEvent=a,l.prototype.focus=function(){},l.prototype.toString=function(){return s(this)},l.prototype.getElementsByClassName=function(d){var u=d.split(" "),c=[];return i(this,function(m){if(m.nodeType===1){var p=(m.className||"").split(" ");u.every(function(b){return p.indexOf(b)!==-1})&&c.push(m)}}),c},l.prototype.getElementsByTagName=function(d){d=d.toLowerCase();var u=[];return i(this.childNodes,function(c){c.nodeType===1&&(d==="*"||c.tagName.toLowerCase()===d)&&u.push(c)}),u},l.prototype.contains=function(d){return i(this,function(u){return d===u})||!1}}),wE=Fe(function(e,t){Si();var i=Xu();function a(r){if(!wi(this,a))return new a;this.childNodes=[],this.parentNode=null,this.ownerDocument=r||null}t.exports=a,a.prototype.type="DocumentFragment",a.prototype.nodeType=11,a.prototype.nodeName="#document-fragment",a.prototype.appendChild=i.prototype.appendChild,a.prototype.replaceChild=i.prototype.replaceChild,a.prototype.removeChild=i.prototype.removeChild,a.prototype.toString=function(){return this.childNodes.map(function(r){return String(r)}).join("")}}),SE=Fe(function(e,t){function i(a){}t.exports=i,i.prototype.initEvent=function(a,r,n){this.type=a,this.bubbles=r,this.cancelable=n},i.prototype.preventDefault=function(){}}),IE=Fe(function(e,t){Si();var i=ju(),a=TE(),r=AE(),n=Xu(),s=wE(),o=SE(),l=Qu(),d=Zu(),u=zu();function c(){if(!wi(this,c))return new c;this.head=this.createElement("head"),this.body=this.createElement("body"),this.documentElement=this.createElement("html"),this.documentElement.appendChild(this.head),this.documentElement.appendChild(this.body),this.childNodes=[this.documentElement],this.nodeType=9}t.exports=c;var m=c.prototype;m.createTextNode=function(p){return new r(p,this)},m.createElementNS=function(p,b){return new n(b,this,p===null?null:String(p))},m.createElement=function(p){return new n(p,this)},m.createDocumentFragment=function(){return new s(this)},m.createEvent=function(p){return new o(p)},m.createComment=function(p){return new a(p,this)},m.getElementById=function(p){return p=String(p),i(this.childNodes,function(b){if(String(b.id)===p)return b})||null},m.getElementsByClassName=n.prototype.getElementsByClassName,m.getElementsByTagName=n.prototype.getElementsByTagName,m.contains=n.prototype.contains,m.removeEventListener=u,m.addEventListener=d,m.dispatchEvent=l}),RE=Fe(function(e,t){t.exports=new(IE())}),Ju=Fe(function(e,t){var i,a=typeof global!="undefined"?global:typeof window!="undefined"?window:{},r=RE();typeof document!="undefined"?i=document:(i=a["__GLOBAL_DOCUMENT_CACHE@4"])||(i=a["__GLOBAL_DOCUMENT_CACHE@4"]=r),t.exports=i});function zo(e,t){(t==null||t>e.length)&&(t=e.length);for(var i=0,a=Array(t);i<t;i++)a[i]=e[i];return a}function ec(e,t){if(e){if(typeof e=="string")return zo(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if(i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set")return Array.from(i);if(i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return zo(e,t)}}function Gt(e,t){return(function(i){if(Array.isArray(i))return i})(e)||(function(i,a){var r=i==null?null:typeof Symbol!="undefined"&&i[Symbol.iterator]||i["@@iterator"];if(r!=null){var n,s,o=[],l=!0,d=!1;try{for(r=r.call(i);!(l=(n=r.next()).done)&&(o.push(n.value),!(a&&o.length===a));l=!0);}catch(u){d=!0,s=u}finally{try{l||r.return==null||r.return()}finally{if(d)throw s}}return o}})(e,t)||ec(e,t)||(function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}var mr=Ge(dt()),tc=Ge(dt()),CE=Ge(dt()),fe={now:function(){var e=CE.default.performance,t=e&&e.timing,i=t&&t.navigationStart;return Math.round(typeof i=="number"&&typeof e.now=="function"?i+e.now():Date.now())}},pr=function(){if(typeof((e=tc.default.crypto)==null?void 0:e.getRandomValues)=="function"){i=new Uint8Array(32),tc.default.crypto.getRandomValues(i);for(var e,t,i,a=0;a<32;a++)i[a]=i[a]%16}else{i=[];for(var r=0;r<32;r++)i[r]=16*Math.random()|0}var n=0;t="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(l){var d=l==="x"?i[n]:3&i[n]|8;return n++,d.toString(16)});var s=fe.now(),o=s==null?void 0:s.toString(16).substring(3);return o?t.substring(0,28)+o:t},ic=function(){return("000000"+(2176782336*Math.random()|0).toString(36)).slice(-6)},ut=function(e){var t;if(e&&e.nodeName!==void 0)return e.muxId||(e.muxId=ic()),e.muxId;try{t=document.querySelector(e)}catch{}return t&&!t.muxId&&(t.muxId=e),(t==null?void 0:t.muxId)||e},Cn=function(e){e&&e.nodeName!==void 0?e=ut(t=e):t=document.querySelector(e);var t,i=t&&t.nodeName?t.nodeName.toLowerCase():"";return[t,e,i]};function ct(e){return(function(t){if(Array.isArray(t))return zo(t)})(e)||(function(t){if(typeof Symbol!="undefined"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)})(e)||ec(e)||(function(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}var Ii={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4},re=(function(e){var t,i,a,r,n,s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:3,o=e?[console,e]:[console],l=(t=console.trace).bind.apply(t,ct(o)),d=(i=console.info).bind.apply(i,ct(o)),u=(a=console.debug).bind.apply(a,ct(o)),c=(r=console.warn).bind.apply(r,ct(o)),m=(n=console.error).bind.apply(n,ct(o)),p=s;return{trace:function(){for(var b=arguments.length,g=Array(b),E=0;E<b;E++)g[E]=arguments[E];if(!(p>Ii.TRACE))return l.apply(void 0,ct(g))},debug:function(){for(var b=arguments.length,g=Array(b),E=0;E<b;E++)g[E]=arguments[E];if(!(p>Ii.DEBUG))return u.apply(void 0,ct(g))},info:function(){for(var b=arguments.length,g=Array(b),E=0;E<b;E++)g[E]=arguments[E];if(!(p>Ii.INFO))return d.apply(void 0,ct(g))},warn:function(){for(var b=arguments.length,g=Array(b),E=0;E<b;E++)g[E]=arguments[E];if(!(p>Ii.WARN))return c.apply(void 0,ct(g))},error:function(){for(var b=arguments.length,g=Array(b),E=0;E<b;E++)g[E]=arguments[E];if(!(p>Ii.ERROR))return m.apply(void 0,ct(g))},get level(){return p},set level(b){b!==this.level&&(p=b!=null?b:s)}}})("[mux]"),Xo=Ge(dt());function Jo(){return(Xo.default.doNotTrack||Xo.default.navigator&&Xo.default.navigator.doNotTrack)==="1"}function K(e){if(e===void 0)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Ce(e,t){if(!wi(e,t))throw TypeError("Cannot call a class as a function")}function ac(e,t){for(var i=0;i<t.length;i++){var a=t[i];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,a.key,a)}}function yt(e,t,i){return t&&ac(e.prototype,t),i&&ac(e,i),e}function D(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function vr(e){return(vr=Object.setPrototypeOf?Object.getPrototypeOf:function(t){return t.__proto__||Object.getPrototypeOf(t)})(e)}function rc(e,t,i){return(rc=typeof Reflect!="undefined"&&Reflect.get?Reflect.get:function(a,r,n){var s=(function(l,d){for(;!Object.prototype.hasOwnProperty.call(l,d)&&(l=vr(l))!==null;);return l})(a,r);if(s){var o=Object.getOwnPropertyDescriptor(s,r);return o.get?o.get.call(n||a):o.value}})(e,t,i||e)}function nc(e,t){return(nc=Object.setPrototypeOf||function(i,a){return i.__proto__=a,i})(e,t)}Si(),Gu();var ht=function(e){return Er(e)[0]},Er=function(e){if(typeof e!="string"||e==="")return["localhost"];var t,i=(e.match(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/)||[])[4];return i&&(t=(i.match(/[^\.]+\.[^\.]+$/)||[])[0]),[i,t]},el=Ge(dt()),Dn={exists:function(){var e=el.default.performance;return(e&&e.timing)!==void 0},domContentLoadedEventEnd:function(){var e=el.default.performance,t=e&&e.timing;return t&&t.domContentLoadedEventEnd},navigationStart:function(){var e=el.default.performance,t=e&&e.timing;return t&&t.navigationStart}};function _e(e,t,i){i=i===void 0?1:i,e[t]=e[t]||0,e[t]+=i}function Ln(e){for(var t=1;t<arguments.length;t++){var i=arguments[t]!=null?arguments[t]:{},a=Object.keys(i);typeof Object.getOwnPropertySymbols=="function"&&(a=a.concat(Object.getOwnPropertySymbols(i).filter(function(r){return Object.getOwnPropertyDescriptor(i,r).enumerable}))),a.forEach(function(r){D(e,r,i[r])})}return e}function tl(e,t){return t=t!=null?t:{},Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):(function(i,a){var r=Object.keys(i);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(i);r.push.apply(r,n)}return r})(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}var sc=["x-request-id","cf-ray","x-amz-cf-id","x-akamai-request-id"],DE=["x-cdn","content-type"].concat(sc);function il(e){var t={};return(e=e||"").trim().split(/[\r\n]+/).forEach(function(i){if(i){var a=i.split(": "),r=a.shift();r&&(DE.indexOf(r.toLowerCase())>=0||r.toLowerCase().indexOf("x-litix-")===0)&&(t[r]=a.join(": "))}}),t}function Mn(e){if(e){var t=sc.find(function(i){return e[i]!==void 0});return t?e[t]:void 0}}var oc=function(e){var t={};for(var i in e){var a=e[i];a["DATA-ID"].search("io.litix.data.")!==-1&&(t[a["DATA-ID"].replace("io.litix.data.","")]=a.VALUE)}return t},On=function(e){if(!e)return{};var t=Dn.navigationStart(),i=e.loading,a=i?i.start:e.trequest,r=i?i.first:e.tfirst,n=i?i.end:e.tload;return{bytesLoaded:e.total,requestStart:Math.round(t+a),responseStart:Math.round(t+r),responseEnd:Math.round(t+n)}},br=function(e){if(!(!e||typeof e.getAllResponseHeaders!="function"))return il(e.getAllResponseHeaders())},LE=function(e,t,i){arguments.length>3&&arguments[3]!==void 0&&arguments[3];var a=arguments.length>4?arguments[4]:void 0,r=e.log,n=e.utils.secondsToMs,s=function(E){var v,T=parseInt(a.version);return T===1&&E.programDateTime!==null&&(v=E.programDateTime),T===0&&E.pdt!==null&&(v=E.pdt),v};if(!Dn.exists())return void r.warn("performance timing not supported. Not tracking HLS.js.");var o=function(E,v){return e.emit(t,E,v)},l=function(E,v){var T=v.levels,A=v.audioTracks,k=v.url,R=v.stats,w=v.networkDetails,I=v.sessionData,C={},x={};T.forEach(function(Se,Be){C[Be]={width:Se.width,height:Se.height,bitrate:Se.bitrate,attrs:Se.attrs}}),A.forEach(function(Se,Be){x[Be]={name:Se.name,language:Se.lang,bitrate:Se.bitrate}});var F=On(R),j=F.bytesLoaded,be=F.requestStart,Ue=F.responseStart,et=F.responseEnd;o("requestcompleted",tl(Ln({},oc(I)),{request_event_type:E,request_bytes_loaded:j,request_start:be,request_response_start:Ue,request_response_end:et,request_type:"manifest",request_hostname:ht(k),request_response_headers:br(w),request_rendition_lists:{media:C,audio:x,video:{}}}))};i.on(a.Events.MANIFEST_LOADED,l);var d=function(E,v){var T=v.details,A=v.level,k=v.networkDetails,R=On(v.stats),w=R.bytesLoaded,I=R.requestStart,C=R.responseStart,x=R.responseEnd,F=T.fragments[T.fragments.length-1],j=s(F)+n(F.duration);o("requestcompleted",{request_event_type:E,request_bytes_loaded:w,request_start:I,request_response_start:C,request_response_end:x,request_current_level:A,request_type:"manifest",request_hostname:ht(T.url),request_response_headers:br(k),video_holdback:T.holdBack&&n(T.holdBack),video_part_holdback:T.partHoldBack&&n(T.partHoldBack),video_part_target_duration:T.partTarget&&n(T.partTarget),video_target_duration:T.targetduration&&n(T.targetduration),video_source_is_live:T.live,player_manifest_newest_program_time:isNaN(j)?void 0:j})};i.on(a.Events.LEVEL_LOADED,d);var u=function(E,v){var T=v.details,A=v.networkDetails,k=On(v.stats);o("requestcompleted",{request_event_type:E,request_bytes_loaded:k.bytesLoaded,request_start:k.requestStart,request_response_start:k.responseStart,request_response_end:k.responseEnd,request_type:"manifest",request_hostname:ht(T.url),request_response_headers:br(A)})};i.on(a.Events.AUDIO_TRACK_LOADED,u);var c=function(E,v){var T=v.stats,A=v.networkDetails,k=v.frag,R=On(T=T||k.stats),w=R.bytesLoaded,I=R.requestStart,C=R.responseStart,x=R.responseEnd,F=A?br(A):void 0,j={request_event_type:E,request_bytes_loaded:w,request_start:I,request_response_start:C,request_response_end:x,request_hostname:A?ht(A.responseURL):void 0,request_id:F?Mn(F):void 0,request_response_headers:F,request_media_duration:k.duration,request_url:A==null?void 0:A.responseURL};k.type==="main"?(j.request_type="media",j.request_current_level=k.level,j.request_video_width=(i.levels[k.level]||{}).width,j.request_video_height=(i.levels[k.level]||{}).height,j.request_labeled_bitrate=(i.levels[k.level]||{}).bitrate):j.request_type=k.type,o("requestcompleted",j)};i.on(a.Events.FRAG_LOADED,c);var m=function(E,v){var T=v.frag,A=T.start;o("fragmentchange",{currentFragmentPDT:s(T),currentFragmentStart:n(A)})};i.on(a.Events.FRAG_CHANGED,m);var p=function(E,v){var T,A=v.type,k=v.details,R=v.response,w=v.fatal,I=v.frag,C=v.networkDetails,x=(I==null?void 0:I.url)||v.url||"",F=C?br(C):void 0;(k===a.ErrorDetails.MANIFEST_LOAD_ERROR||k===a.ErrorDetails.MANIFEST_LOAD_TIMEOUT||k===a.ErrorDetails.FRAG_LOAD_ERROR||k===a.ErrorDetails.FRAG_LOAD_TIMEOUT||k===a.ErrorDetails.LEVEL_LOAD_ERROR||k===a.ErrorDetails.LEVEL_LOAD_TIMEOUT||k===a.ErrorDetails.AUDIO_TRACK_LOAD_ERROR||k===a.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT||k===a.ErrorDetails.SUBTITLE_LOAD_ERROR||k===a.ErrorDetails.SUBTITLE_LOAD_TIMEOUT||k===a.ErrorDetails.KEY_LOAD_ERROR||k===a.ErrorDetails.KEY_LOAD_TIMEOUT)&&o("requestfailed",{request_error:k,request_url:x,request_hostname:ht(x),request_id:F?Mn(F):void 0,request_type:k===a.ErrorDetails.FRAG_LOAD_ERROR||k===a.ErrorDetails.FRAG_LOAD_TIMEOUT?"media":k===a.ErrorDetails.AUDIO_TRACK_LOAD_ERROR||k===a.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT?"audio":k===a.ErrorDetails.SUBTITLE_LOAD_ERROR||k===a.ErrorDetails.SUBTITLE_LOAD_TIMEOUT?"subtitle":k===a.ErrorDetails.KEY_LOAD_ERROR||k===a.ErrorDetails.KEY_LOAD_TIMEOUT?"encryption":"manifest",request_error_code:R==null?void 0:R.code,request_error_text:R==null?void 0:R.text}),w&&o("error",{player_error_code:A,player_error_message:k,player_error_context:"".concat(x?"url: ".concat(x,`
`):"")+"".concat(R&&(R.code||R.text)?"response: ".concat(R.code,", ").concat(R.text,`
`):"")+"".concat(v.reason?"failure reason: ".concat(v.reason,`
`):"")+"".concat(v.level?"level: ".concat(v.level,`
`):"")+"".concat(v.parent?"parent stream controller: ".concat(v.parent,`
`):"")+"".concat(v.buffer?"buffer length: ".concat(v.buffer,`
`):"")+"".concat(v.error?"error: ".concat(v.error,`
`):"")+"".concat(v.event?"event: ".concat(v.event,`
`):"")+"".concat(v.err?"error message: ".concat((T=v.err)==null?void 0:T.message,`
`):"")})};i.on(a.Events.ERROR,p);var b=function(E,v){var T=v.frag,A=T&&T._url||"";o("requestcanceled",{request_event_type:E,request_url:A,request_type:"media",request_hostname:ht(A)})};i.on(a.Events.FRAG_LOAD_EMERGENCY_ABORTED,b);var g=function(E,v){var T=v.level,A=i.levels[T];if(A&&A.attrs&&A.attrs.BANDWIDTH){var k,R=A.attrs.BANDWIDTH,w=parseFloat(A.attrs["FRAME-RATE"]);isNaN(w)||(k=w),R?o("renditionchange",{video_source_fps:k,video_source_bitrate:R,video_source_width:A.width,video_source_height:A.height,video_source_rendition_name:A.name,video_source_codec:A==null?void 0:A.videoCodec}):r.warn("missing BANDWIDTH from HLS manifest parsed by HLS.js")}};i.on(a.Events.LEVEL_SWITCHED,g),i._stopMuxMonitor=function(){i.off(a.Events.MANIFEST_LOADED,l),i.off(a.Events.LEVEL_LOADED,d),i.off(a.Events.AUDIO_TRACK_LOADED,u),i.off(a.Events.FRAG_LOADED,c),i.off(a.Events.FRAG_CHANGED,m),i.off(a.Events.ERROR,p),i.off(a.Events.FRAG_LOAD_EMERGENCY_ABORTED,b),i.off(a.Events.LEVEL_SWITCHED,g),i.off(a.Events.DESTROYING,i._stopMuxMonitor),delete i._stopMuxMonitor},i.on(a.Events.DESTROYING,i._stopMuxMonitor)},ME=function(e){e&&typeof e._stopMuxMonitor=="function"&&e._stopMuxMonitor()},lc=function(e,t){if(!e||!e.requestEndDate)return{};var i,a=ht(e.url),r=e.url,n=e.bytesLoaded,s=new Date(e.requestStartDate).getTime(),o=new Date(e.firstByteDate).getTime(),l=new Date(e.requestEndDate).getTime(),d=isNaN(e.duration)?0:e.duration,u=typeof t.getMetricsFor=="function"?t.getMetricsFor(e.mediaType).HttpList:t.getDashMetrics().getHttpRequests(e.mediaType);u.length>0&&(i=il(u[u.length-1]._responseHeaders||""));var c=i?Mn(i):void 0;return{requestStart:s,requestResponseStart:o,requestResponseEnd:l,requestBytesLoaded:n,requestResponseHeaders:i,requestMediaDuration:d,requestHostname:a,requestUrl:r,requestId:c}},OE=function(e,t){var i=t.getQualityFor(e),a=t.getCurrentTrackFor(e).bitrateList;return a?{currentLevel:i,renditionWidth:a[i].width||null,renditionHeight:a[i].height||null,renditionBitrate:a[i].bandwidth}:{}},NE=function(e){var t;return(t=e.match(/.*codecs\*?="(.*)"/))==null?void 0:t[1]},xE=function(e){try{var t,i;return(i=e.getVersion)==null||(t=i.call(e))==null?void 0:t.split(".").map(function(a){return parseInt(a)})[0]}catch{return!1}},PE=function(e,t,i){arguments.length>3&&arguments[3]!==void 0&&arguments[3];var a=e.log;if(!i||!i.on)return void a.warn("Invalid dash.js player reference. Monitoring blocked.");var r=xE(i),n=function(E,v){return e.emit(t,E,v)},s=function(E){var v=E.type,T=(E.data||{}).url;n("requestcompleted",{request_event_type:v,request_start:0,request_response_start:0,request_response_end:0,request_bytes_loaded:-1,request_type:"manifest",request_hostname:ht(T),request_url:T})};i.on("manifestLoaded",s);var o={},l=function(E){if(typeof E.getRequests!="function")return null;var v=E.getRequests({state:"executed"});return v.length===0?null:v[v.length-1]},d=function(E){var v=E.type,T=E.chunk,A=E.request,k=(T||{}).mediaInfo||{},R=k.type,w=k.bitrateList,I={};(w=w||[]).forEach(function(Be,$e){I[$e]={},I[$e].width=Be.width,I[$e].height=Be.height,I[$e].bitrate=Be.bandwidth,I[$e].attrs={}}),R==="video"?o.video=I:R==="audio"?o.audio=I:o.media=I;var C=lc(A,i),x=C.requestStart,F=C.requestResponseStart,j=C.requestResponseEnd,be=C.requestResponseHeaders,Ue=C.requestMediaDuration,et=C.requestHostname,Se=C.requestUrl;n("requestcompleted",{request_event_type:v,request_start:x,request_response_start:F,request_response_end:j,request_bytes_loaded:-1,request_type:R+"_init",request_response_headers:be,request_hostname:et,request_id:C.requestId,request_url:Se,request_media_duration:Ue,request_rendition_lists:o})};r>=4?i.on("initFragmentLoaded",d):i.on("initFragmentLoaded",function(E){var v=E.type,T=E.fragmentModel,A=E.chunk;d({type:v,request:l(T),chunk:A})});var u=function(E){var v=E.type,T=E.chunk,A=E.request,k=T||{},R=k.mediaInfo,w=k.start,I=(R||{}).type,C=lc(A,i),x=C.requestStart,F=C.requestResponseStart,j=C.requestResponseEnd,be=C.requestBytesLoaded,Ue=C.requestResponseHeaders,et=C.requestMediaDuration,Se=C.requestHostname,Be=C.requestUrl,$e=C.requestId,Ve=OE(I,i),oi=Ve.currentLevel,ki=Ve.renditionWidth,$t=Ve.renditionHeight;n("requestcompleted",{request_event_type:v,request_start:x,request_response_start:F,request_response_end:j,request_bytes_loaded:be,request_type:I,request_response_headers:Ue,request_hostname:Se,request_id:$e,request_url:Be,request_media_start_time:w,request_media_duration:et,request_current_level:oi,request_labeled_bitrate:Ve.renditionBitrate,request_video_width:ki,request_video_height:$t})};r>=4?i.on("mediaFragmentLoaded",u):i.on("mediaFragmentLoaded",function(E){var v=E.type,T=E.fragmentModel,A=E.chunk;u({type:v,request:l(T),chunk:A})});var c={video:void 0,audio:void 0,totalBitrate:void 0},m=function(){if(c.video&&typeof c.video.bitrate=="number"){if(!(c.video.width&&c.video.height))return void a.warn("have bitrate info for video but missing width/height");var E=c.video.bitrate;if(c.audio&&typeof c.audio.bitrate=="number"&&(E+=c.audio.bitrate),E!==c.totalBitrate)return c.totalBitrate=E,{video_source_bitrate:E,video_source_height:c.video.height,video_source_width:c.video.width,video_source_codec:NE(c.video.codec)}}},p=function(E,v,T){if(typeof E.newQuality!="number")return void a.warn("missing evt.newQuality in qualityChangeRendered event",E);var A=E.mediaType;if(A==="audio"||A==="video"){var k=i.getBitrateInfoListFor(A).find(function(w){return w.qualityIndex===E.newQuality});if(!(k&&typeof k.bitrate=="number"))return void a.warn("missing bitrate info for ".concat(A));c[A]=tl(Ln({},k),{codec:i.getCurrentTrackFor(A).codec});var R=m();R&&n("renditionchange",R)}};i.on("qualityChangeRendered",p);var b=function(E){var v=E.request,T=E.mediaType;n("requestcanceled",{request_event_type:(v=v||{}).type+"_"+v.action,request_url:v.url,request_type:T,request_hostname:ht(v.url)})};i.on("fragmentLoadingAbandoned",b);var g=function(E){var v,T,A=E.error,k=(A==null||(v=A.data)==null?void 0:v.request)||{},R=(A==null||(T=A.data)==null?void 0:T.response)||{};(A==null?void 0:A.code)===27&&n("requestfailed",{request_error:k.type+"_"+k.action,request_url:k.url,request_hostname:ht(k.url),request_type:k.mediaType,request_error_code:R.status,request_error_text:R.statusText});var w="".concat(k!=null&&k.url?"url: ".concat(k.url,`
`):"")+"".concat(R!=null&&R.status||R!=null&&R.statusText?"response: ".concat(R==null?void 0:R.status,", ").concat(R==null?void 0:R.statusText,`
`):"");n("error",{player_error_code:A==null?void 0:A.code,player_error_message:A==null?void 0:A.message,player_error_context:w})};i.on("error",g),i._stopMuxMonitor=function(){i.off("manifestLoaded",s),i.off("initFragmentLoaded",d),i.off("mediaFragmentLoaded",u),i.off("qualityChangeRendered",p),i.off("error",g),i.off("fragmentLoadingAbandoned",b),delete i._stopMuxMonitor}},UE=function(e){e&&typeof e._stopMuxMonitor=="function"&&e._stopMuxMonitor()},dc=0,BE=(function(){function e(){Ce(this,e),D(this,"_listeners",void 0)}return yt(e,[{key:"on",value:function(t,i,a){return i._eventEmitterGuid=i._eventEmitterGuid||++dc,this._listeners=this._listeners||{},this._listeners[t]=this._listeners[t]||[],a&&(i=i.bind(a)),this._listeners[t].push(i),i}},{key:"off",value:function(t,i){var a=this._listeners&&this._listeners[t];a&&a.forEach(function(r,n){r._eventEmitterGuid===i._eventEmitterGuid&&a.splice(n,1)})}},{key:"one",value:function(t,i,a){var r=this;i._eventEmitterGuid=i._eventEmitterGuid||++dc;var n=function(){r.off(t,n),i.apply(a||this,arguments)};n._eventEmitterGuid=i._eventEmitterGuid,this.on(t,n)}},{key:"emit",value:function(t,i){var a=this;if(this._listeners){i=i||{};var r=this._listeners["before*"]||[],n=this._listeners[t]||[],s=this._listeners["after"+t]||[],o=function(l,d){(l=l.slice()).forEach(function(u){u.call(a,{type:t},d)})};o(r,i),o(n,i),o(s,i)}}}]),e})(),al=Ge(dt()),WE=(function(){function e(t){var i=this;Ce(this,e),D(this,"_playbackHeartbeatInterval",void 0),D(this,"_playheadShouldBeProgressing",void 0),D(this,"pm",void 0),this.pm=t,this._playbackHeartbeatInterval=null,this._playheadShouldBeProgressing=!1,t.on("playing",function(){i._playheadShouldBeProgressing=!0}),t.on("play",this._startPlaybackHeartbeatInterval.bind(this)),t.on("playing",this._startPlaybackHeartbeatInterval.bind(this)),t.on("adbreakstart",this._startPlaybackHeartbeatInterval.bind(this)),t.on("adplay",this._startPlaybackHeartbeatInterval.bind(this)),t.on("adplaying",this._startPlaybackHeartbeatInterval.bind(this)),t.on("devicewake",this._startPlaybackHeartbeatInterval.bind(this)),t.on("viewstart",this._startPlaybackHeartbeatInterval.bind(this)),t.on("rebufferstart",this._startPlaybackHeartbeatInterval.bind(this)),t.on("pause",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("ended",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("viewend",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("error",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("aderror",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("adpause",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("adended",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("adbreakend",this._stopPlaybackHeartbeatInterval.bind(this)),t.on("seeked",function(){t.data.player_is_paused?i._stopPlaybackHeartbeatInterval():i._startPlaybackHeartbeatInterval()}),t.on("timeupdate",function(){i._playbackHeartbeatInterval!==null&&t.emit("playbackheartbeat")}),t.on("devicesleep",function(a,r){i._playbackHeartbeatInterval!==null&&(al.default.clearInterval(i._playbackHeartbeatInterval),t.emit("playbackheartbeatend",{viewer_time:r.viewer_time}),i._playbackHeartbeatInterval=null)})}return yt(e,[{key:"_startPlaybackHeartbeatInterval",value:function(){var t=this;this._playbackHeartbeatInterval===null&&(this.pm.emit("playbackheartbeat"),this._playbackHeartbeatInterval=al.default.setInterval(function(){t.pm.emit("playbackheartbeat")},this.pm.playbackHeartbeatTime))}},{key:"_stopPlaybackHeartbeatInterval",value:function(){this._playheadShouldBeProgressing=!1,this._playbackHeartbeatInterval!==null&&(al.default.clearInterval(this._playbackHeartbeatInterval),this.pm.emit("playbackheartbeatend"),this._playbackHeartbeatInterval=null)}}]),e})(),HE=function e(t){var i=this;Ce(this,e),D(this,"viewErrored",void 0),t.on("viewinit",function(){i.viewErrored=!1}),t.on("error",function(a,r){try{var n=t.errorTranslator({player_error_code:r.player_error_code,player_error_message:r.player_error_message,player_error_context:r.player_error_context,player_error_severity:r.player_error_severity,player_error_business_exception:r.player_error_business_exception});n&&(t.data.player_error_code=n.player_error_code||r.player_error_code,t.data.player_error_message=n.player_error_message||r.player_error_message,t.data.player_error_context=n.player_error_context||r.player_error_context,t.data.player_error_severity=n.player_error_severity||r.player_error_severity,t.data.player_error_business_exception=n.player_error_business_exception||r.player_error_business_exception,i.viewErrored=!0)}catch(s){t.mux.log.warn("Exception in error translator callback.",s),i.viewErrored=!0}}),t.on("aftererror",function(){var a,r,n,s,o;(a=t.data)==null||delete a.player_error_code,(r=t.data)==null||delete r.player_error_message,(n=t.data)==null||delete n.player_error_context,(s=t.data)==null||delete s.player_error_severity,(o=t.data)==null||delete o.player_error_business_exception})},VE=(function(){function e(t){Ce(this,e),D(this,"_watchTimeTrackerLastCheckedTime",void 0),D(this,"pm",void 0),this.pm=t,this._watchTimeTrackerLastCheckedTime=null,t.on("playbackheartbeat",this._updateWatchTime.bind(this)),t.on("playbackheartbeatend",this._clearWatchTimeState.bind(this))}return yt(e,[{key:"_updateWatchTime",value:function(t,i){var a=i.viewer_time;this._watchTimeTrackerLastCheckedTime===null&&(this._watchTimeTrackerLastCheckedTime=a),_e(this.pm.data,"view_watch_time",a-this._watchTimeTrackerLastCheckedTime),this._watchTimeTrackerLastCheckedTime=a}},{key:"_clearWatchTimeState",value:function(t,i){this._updateWatchTime(t,i),this._watchTimeTrackerLastCheckedTime=null}}]),e})(),FE=(function(){function e(t){var i=this;Ce(this,e),D(this,"_playbackTimeTrackerLastPlayheadPosition",void 0),D(this,"_lastTime",void 0),D(this,"_isAdPlaying",void 0),D(this,"_callbackUpdatePlaybackTime",void 0),D(this,"pm",void 0),this.pm=t,this._playbackTimeTrackerLastPlayheadPosition=-1,this._lastTime=fe.now(),this._isAdPlaying=!1,this._callbackUpdatePlaybackTime=null;var a=this._startPlaybackTimeTracking.bind(this);t.on("playing",a),t.on("adplaying",a),t.on("seeked",a);var r=this._stopPlaybackTimeTracking.bind(this);t.on("playbackheartbeatend",r),t.on("seeking",r),t.on("adplaying",function(){i._isAdPlaying=!0}),t.on("adended",function(){i._isAdPlaying=!1}),t.on("adpause",function(){i._isAdPlaying=!1}),t.on("adbreakstart",function(){i._isAdPlaying=!1}),t.on("adbreakend",function(){i._isAdPlaying=!1}),t.on("adplay",function(){i._isAdPlaying=!1}),t.on("viewinit",function(){i._playbackTimeTrackerLastPlayheadPosition=-1,i._lastTime=fe.now(),i._isAdPlaying=!1,i._callbackUpdatePlaybackTime=null})}return yt(e,[{key:"_startPlaybackTimeTracking",value:function(){this._callbackUpdatePlaybackTime===null&&(this._callbackUpdatePlaybackTime=this._updatePlaybackTime.bind(this),this._playbackTimeTrackerLastPlayheadPosition=this.pm.data.player_playhead_time,this.pm.on("playbackheartbeat",this._callbackUpdatePlaybackTime))}},{key:"_stopPlaybackTimeTracking",value:function(){this._callbackUpdatePlaybackTime&&(this._updatePlaybackTime(),this.pm.off("playbackheartbeat",this._callbackUpdatePlaybackTime),this._callbackUpdatePlaybackTime=null,this._playbackTimeTrackerLastPlayheadPosition=-1)}},{key:"_updatePlaybackTime",value:function(){var t=this.pm.data.player_playhead_time,i=fe.now(),a=-1;this._playbackTimeTrackerLastPlayheadPosition>=0&&t>this._playbackTimeTrackerLastPlayheadPosition?a=t-this._playbackTimeTrackerLastPlayheadPosition:this._isAdPlaying&&(a=i-this._lastTime),a>0&&a<=1e3&&_e(this.pm.data,"view_content_playback_time",a),this._playbackTimeTrackerLastPlayheadPosition=t,this._lastTime=i}}]),e})(),qE=(function(){function e(t){Ce(this,e),D(this,"pm",void 0),this.pm=t;var i=this._updatePlayheadTime.bind(this);t.on("playbackheartbeat",i),t.on("playbackheartbeatend",i),t.on("timeupdate",i),t.on("destroy",function(){t.off("timeupdate",i)})}return yt(e,[{key:"_updateMaxPlayheadPosition",value:function(){this.pm.data.view_max_playhead_position=this.pm.data.view_max_playhead_position===void 0?this.pm.data.player_playhead_time:Math.max(this.pm.data.view_max_playhead_position,this.pm.data.player_playhead_time)}},{key:"_updatePlayheadTime",value:function(t,i){var a=this,r=function(){a.pm.currentFragmentPDT&&a.pm.currentFragmentStart&&(a.pm.data.player_program_time=a.pm.currentFragmentPDT+a.pm.data.player_playhead_time-a.pm.currentFragmentStart)};if(i&&i.player_playhead_time)this.pm.data.player_playhead_time=i.player_playhead_time,r(),this._updateMaxPlayheadPosition();else if(this.pm.getPlayheadTime){var n=this.pm.getPlayheadTime();n!==void 0&&(this.pm.data.player_playhead_time=n,r(),this._updateMaxPlayheadPosition())}}}]),e})(),KE=function e(t){if(Ce(this,e),!t.disableRebufferTracking){var i,a=function(n,s){r(s),i=void 0},r=function(n){if(i){var s=n.viewer_time-i;_e(t.data,"view_rebuffer_duration",s),i=n.viewer_time,t.data.view_rebuffer_duration>3e5&&(t.emit("viewend"),t.send("viewend"),t.mux.log.warn("Ending view after rebuffering for longer than ".concat(3e5,"ms, future events will be ignored unless a programchange or videochange occurs.")))}t.data.view_watch_time>=0&&t.data.view_rebuffer_count>0&&(t.data.view_rebuffer_frequency=t.data.view_rebuffer_count/t.data.view_watch_time,t.data.view_rebuffer_percentage=t.data.view_rebuffer_duration/t.data.view_watch_time)};t.on("playbackheartbeat",function(n,s){return r(s)}),t.on("rebufferstart",function(n,s){i||(_e(t.data,"view_rebuffer_count",1),i=s.viewer_time,t.one("rebufferend",a))}),t.on("viewinit",function(){i=void 0,t.off("rebufferend",a)})}},$E=(function(){function e(t){var i=this;Ce(this,e),D(this,"_lastCheckedTime",void 0),D(this,"_lastPlayheadTime",void 0),D(this,"_lastPlayheadTimeUpdatedTime",void 0),D(this,"_rebuffering",void 0),D(this,"pm",void 0),this.pm=t,t.disableRebufferTracking||t.disablePlayheadRebufferTracking||(this._lastCheckedTime=null,this._lastPlayheadTime=null,this._lastPlayheadTimeUpdatedTime=null,t.on("playbackheartbeat",this._checkIfRebuffering.bind(this)),t.on("playbackheartbeatend",this._cleanupRebufferTracker.bind(this)),t.on("seeking",function(){i._cleanupRebufferTracker(null,{viewer_time:fe.now()})}))}return yt(e,[{key:"_checkIfRebuffering",value:function(t,i){if(this.pm.seekingTracker.isSeeking||this.pm.adTracker.isAdBreak||!this.pm.playbackHeartbeat._playheadShouldBeProgressing)return void this._cleanupRebufferTracker(t,i);if(this._lastCheckedTime===null)return void this._prepareRebufferTrackerState(i.viewer_time);if(this._lastPlayheadTime!==this.pm.data.player_playhead_time)return void this._cleanupRebufferTracker(t,i,!0);var a=i.viewer_time-this._lastPlayheadTimeUpdatedTime;typeof this.pm.sustainedRebufferThreshold=="number"&&a>=this.pm.sustainedRebufferThreshold&&(this._rebuffering||(this._rebuffering=!0,this.pm.emit("rebufferstart",{viewer_time:this._lastPlayheadTimeUpdatedTime}))),this._lastCheckedTime=i.viewer_time}},{key:"_clearRebufferTrackerState",value:function(){this._lastCheckedTime=null,this._lastPlayheadTime=null,this._lastPlayheadTimeUpdatedTime=null}},{key:"_prepareRebufferTrackerState",value:function(t){this._lastCheckedTime=t,this._lastPlayheadTime=this.pm.data.player_playhead_time,this._lastPlayheadTimeUpdatedTime=t}},{key:"_cleanupRebufferTracker",value:function(t,i){var a=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(this._rebuffering)this._rebuffering=!1,this.pm.emit("rebufferend",{viewer_time:i.viewer_time});else{if(this._lastCheckedTime===null)return;var r=this.pm.data.player_playhead_time-this._lastPlayheadTime,n=i.viewer_time-this._lastPlayheadTimeUpdatedTime;typeof this.pm.minimumRebufferDuration=="number"&&r>0&&n-r>this.pm.minimumRebufferDuration&&(this._lastCheckedTime=null,this.pm.emit("rebufferstart",{viewer_time:this._lastPlayheadTimeUpdatedTime}),this.pm.emit("rebufferend",{viewer_time:this._lastPlayheadTimeUpdatedTime+n-r}))}a?this._prepareRebufferTrackerState(i.viewer_time):this._clearRebufferTrackerState()}}]),e})(),YE=(function(){function e(t){var i=this;Ce(this,e),D(this,"NAVIGATION_START",void 0),D(this,"pm",void 0),this.pm=t,t.on("viewinit",function(){var a=t.data,r=a.view_id;if(!a.view_program_changed){var n=function(s,o){var l=o.viewer_time;(s.type==="playing"&&t.data.view_time_to_first_frame===void 0||s.type==="adplaying"&&(t.data.view_time_to_first_frame===void 0||i._inPrerollPosition()))&&i.calculateTimeToFirstFrame(l||fe.now(),r)};t.one("playing",n),t.one("adplaying",n),t.one("viewend",function(){t.off("playing",n),t.off("adplaying",n)})}})}return yt(e,[{key:"_inPrerollPosition",value:function(){return this.pm.data.view_content_playback_time===void 0||this.pm.data.view_content_playback_time<=1e3}},{key:"calculateTimeToFirstFrame",value:function(t,i){i===this.pm.data.view_id&&(this.pm.watchTimeTracker._updateWatchTime(null,{viewer_time:t}),this.pm.data.view_time_to_first_frame=this.pm.data.view_watch_time,(this.pm.data.player_autoplay_on||this.pm.data.video_is_autoplay)&&this.NAVIGATION_START&&(this.pm.data.view_aggregate_startup_time=this.pm.data.view_start+this.pm.data.view_watch_time-this.NAVIGATION_START))}}]),e})(),GE=function e(t){var i=this;Ce(this,e),D(this,"_lastPlayerHeight",void 0),D(this,"_lastPlayerWidth",void 0),D(this,"_lastPlayheadPosition",void 0),D(this,"_lastSourceHeight",void 0),D(this,"_lastSourceWidth",void 0),t.on("viewinit",function(){i._lastPlayheadPosition=-1}),["pause","rebufferstart","seeking","error","adbreakstart","hb","renditionchange","orientationchange","viewend"].forEach(function(a){t.on(a,function(){if(i._lastPlayheadPosition>=0&&t.data.player_playhead_time>=0&&i._lastPlayerWidth>=0&&i._lastSourceWidth>0&&i._lastPlayerHeight>=0&&i._lastSourceHeight>0){var r=t.data.player_playhead_time-i._lastPlayheadPosition;if(r<0){i._lastPlayheadPosition=-1;return}var n=Math.min(i._lastPlayerWidth/i._lastSourceWidth,i._lastPlayerHeight/i._lastSourceHeight),s=Math.max(0,n-1),o=Math.max(0,1-n);t.data.view_max_upscale_percentage=Math.max(t.data.view_max_upscale_percentage||0,s),t.data.view_max_downscale_percentage=Math.max(t.data.view_max_downscale_percentage||0,o),_e(t.data,"view_total_content_playback_time",r),_e(t.data,"view_total_upscaling",s*r),_e(t.data,"view_total_downscaling",o*r)}i._lastPlayheadPosition=-1})}),["playing","hb","renditionchange","orientationchange"].forEach(function(a){t.on(a,function(){i._lastPlayheadPosition=t.data.player_playhead_time,i._lastPlayerWidth=t.data.player_width,i._lastPlayerHeight=t.data.player_height,i._lastSourceWidth=t.data.video_source_width,i._lastSourceHeight=t.data.video_source_height})})},jE=function e(t){var i=this;Ce(this,e),D(this,"isSeeking",void 0),this.isSeeking=!1;var a=-1,r=function(){var n=fe.now(),s=(t.data.viewer_time||n)-(a||n);_e(t.data,"view_seek_duration",s),t.data.view_max_seek_time=Math.max(t.data.view_max_seek_time||0,s),i.isSeeking=!1,a=-1};t.on("seeking",function(n,s){if(Object.assign(t.data,s),i.isSeeking&&s.viewer_time-a<=2e3){a=s.viewer_time;return}i.isSeeking&&r(),i.isSeeking=!0,a=s.viewer_time,_e(t.data,"view_seek_count",1),t.send("seeking")}),t.on("seeked",function(){r()}),t.on("viewend",function(){i.isSeeking&&(r(),t.send("seeked")),i.isSeeking=!1,a=-1})},uc=function(e,t){e.push(t),e.sort(function(i,a){return i.viewer_time-a.viewer_time})},QE=["adbreakstart","adrequest","adresponse","adplay","adplaying","adpause","adended","adbreakend","aderror","adclicked","adskipped"],ZE=(function(){function e(t){var i=this;Ce(this,e),D(this,"_adHasPlayed",void 0),D(this,"_adRequests",void 0),D(this,"_adResponses",void 0),D(this,"_currentAdRequestNumber",void 0),D(this,"_currentAdResponseNumber",void 0),D(this,"_prerollPlayTime",void 0),D(this,"_wouldBeNewAdPlay",void 0),D(this,"isAdBreak",void 0),D(this,"pm",void 0),this.pm=t,t.on("viewinit",function(){i.isAdBreak=!1,i._currentAdRequestNumber=0,i._currentAdResponseNumber=0,i._adRequests=[],i._adResponses=[],i._adHasPlayed=!1,i._wouldBeNewAdPlay=!0,i._prerollPlayTime=void 0}),QE.forEach(function(r){return t.on(r,i._updateAdData.bind(i))});var a=function(){i.isAdBreak=!1};t.on("adbreakstart",function(){i.isAdBreak=!0}),t.on("play",a),t.on("playing",a),t.on("viewend",a),t.on("adrequest",function(r,n){n=Object.assign({ad_request_id:"generatedAdRequestId"+i._currentAdRequestNumber++},n),uc(i._adRequests,n),_e(t.data,"view_ad_request_count"),i.inPrerollPosition()&&(t.data.view_preroll_requested=!0,i._adHasPlayed||_e(t.data,"view_preroll_request_count"))}),t.on("adresponse",function(r,n){n=Object.assign({ad_request_id:"generatedAdRequestId"+i._currentAdResponseNumber++},n),uc(i._adResponses,n);var s=i.findAdRequest(n.ad_request_id);s&&_e(t.data,"view_ad_request_time",Math.max(0,n.viewer_time-s.viewer_time))}),t.on("adplay",function(r,n){i._adHasPlayed=!0,i._wouldBeNewAdPlay&&(i._wouldBeNewAdPlay=!1,_e(t.data,"view_ad_played_count")),i.inPrerollPosition()&&!t.data.view_preroll_played&&(t.data.view_preroll_played=!0,i._adRequests.length>0&&(t.data.view_preroll_request_time=Math.max(0,n.viewer_time-i._adRequests[0].viewer_time)),t.data.view_start&&(t.data.view_startup_preroll_request_time=Math.max(0,n.viewer_time-t.data.view_start)),i._prerollPlayTime=n.viewer_time)}),t.on("adplaying",function(r,n){i.inPrerollPosition()&&t.data.view_preroll_load_time===void 0&&i._prerollPlayTime!==void 0&&(t.data.view_preroll_load_time=n.viewer_time-i._prerollPlayTime,t.data.view_startup_preroll_load_time=n.viewer_time-i._prerollPlayTime)}),t.on("adclicked",function(r,n){i._wouldBeNewAdPlay||_e(t.data,"view_ad_clicked_count")}),t.on("adskipped",function(r,n){i._wouldBeNewAdPlay||_e(t.data,"view_ad_skipped_count")}),t.on("adended",function(){i._wouldBeNewAdPlay=!0}),t.on("aderror",function(){i._wouldBeNewAdPlay=!0})}return yt(e,[{key:"inPrerollPosition",value:function(){return this.pm.data.view_content_playback_time===void 0||this.pm.data.view_content_playback_time<=1e3}},{key:"findAdRequest",value:function(t){for(var i=0;i<this._adRequests.length;i++)if(this._adRequests[i].ad_request_id===t)return this._adRequests[i]}},{key:"_updateAdData",value:function(t,i){if(this.inPrerollPosition()){if(!this.pm.data.view_preroll_ad_tag_hostname&&i.ad_tag_url){var a=Gt(Er(i.ad_tag_url),2),r=a[0],n=a[1];this.pm.data.view_preroll_ad_tag_domain=n,this.pm.data.view_preroll_ad_tag_hostname=r}if(!this.pm.data.view_preroll_ad_asset_hostname&&i.ad_asset_url){var s=Gt(Er(i.ad_asset_url),2),o=s[0],l=s[1];this.pm.data.view_preroll_ad_asset_domain=l,this.pm.data.view_preroll_ad_asset_hostname=o}}this.pm.data.ad_asset_url=i==null?void 0:i.ad_asset_url,this.pm.data.ad_tag_url=i==null?void 0:i.ad_tag_url,this.pm.data.ad_creative_id=i==null?void 0:i.ad_creative_id,this.pm.data.ad_id=i==null?void 0:i.ad_id,this.pm.data.ad_universal_id=i==null?void 0:i.ad_universal_id}}]),e})(),cc=Ge(dt()),zE=function e(t){Ce(this,e);var i,a,r=function(){t.disableRebufferTracking||(_e(t.data,"view_waiting_rebuffer_count",1),i=fe.now(),a=cc.default.setInterval(function(){if(i){var d=fe.now();_e(t.data,"view_waiting_rebuffer_duration",d-i),i=d}},250))},n=function(){t.disableRebufferTracking||i&&(_e(t.data,"view_waiting_rebuffer_duration",fe.now()-i),i=!1,cc.default.clearInterval(a))},s=!1,o=function(){s=!0},l=function(){s=!1,n()};t.on("waiting",function(){s&&r()}),t.on("playing",function(){n(),o()}),t.on("pause",l),t.on("seeking",l)},XE=function e(t){var i=this;Ce(this,e),D(this,"lastWallClockTime",void 0);var a=function(){i.lastWallClockTime=fe.now(),t.on("before*",r)},r=function(n){var s=fe.now(),o=i.lastWallClockTime;i.lastWallClockTime=s,s-o>3e4&&(t.emit("devicesleep",{viewer_time:o}),Object.assign(t.data,{viewer_time:o}),t.send("devicesleep"),t.emit("devicewake",{viewer_time:s}),Object.assign(t.data,{viewer_time:s}),t.send("devicewake"))};t.one("playbackheartbeat",a),t.on("playbackheartbeatend",function(){t.off("before*",r),t.one("playbackheartbeat",a)})},rl=Ge(dt()),hc=(function(){var e=function(){for(var t=0,i={};t<arguments.length;t++){var a=arguments[t];for(var r in a)i[r]=a[r]}return i};return(function t(i){function a(r,n,s){var o;if(typeof document!="undefined"){if(arguments.length>1){if(typeof(s=e({path:"/"},a.defaults,s)).expires=="number"){var l=new Date;l.setMilliseconds(l.getMilliseconds()+864e5*s.expires),s.expires=l}try{o=JSON.stringify(n),/^[\{\[]/.test(o)&&(n=o)}catch{}return n=i.write?i.write(n,r):encodeURIComponent(String(n)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),r=(r=(r=encodeURIComponent(String(r))).replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent)).replace(/[\(\)]/g,escape),document.cookie=[r,"=",n,s.expires?"; expires="+s.expires.toUTCString():"",s.path?"; path="+s.path:"",s.domain?"; domain="+s.domain:"",s.secure?"; secure":""].join("")}r||(o={});for(var d=document.cookie?document.cookie.split("; "):[],u=/(%[0-9A-Z]{2})+/g,c=0;c<d.length;c++){var m=d[c].split("="),p=m.slice(1).join("=");p.charAt(0)==='"'&&(p=p.slice(1,-1));try{var b=m[0].replace(u,decodeURIComponent);if(p=i.read?i.read(p,b):i(p,b)||p.replace(u,decodeURIComponent),this.json)try{p=JSON.parse(p)}catch{}if(r===b){o=p;break}r||(o[b]=p)}catch{}}return o}}return a.set=a,a.get=function(r){return a.call(a,r)},a.getJSON=function(){return a.apply({json:!0},[].slice.call(arguments))},a.defaults={},a.remove=function(r,n){a(r,"",e(n,{expires:-1}))},a.withConverter=t,a})(function(){})})(),mc="muxData",pc=function(){var e;try{e=(hc.get(mc)||"").split("&").reduce(function(t,i){var a=Gt(i.split("="),2),r=a[0],n=a[1],s=+n;return t[r]=n&&s==n?s:n,t},{})}catch{e={}}return e},vc=function(e){try{hc.set(mc,Object.entries(e).map(function(t){var i=Gt(t,2),a=i[0],r=i[1];return"".concat(a,"=").concat(r)}).join("&"),{expires:365})}catch{}},JE=function(){var e=pc();return e.mux_viewer_id=e.mux_viewer_id||pr(),e.msn=e.msn||Math.random(),vc(e),{mux_viewer_id:e.mux_viewer_id,mux_sample_number:e.msn}},e0=function(){var e=pc(),t=fe.now();return e.session_start&&(e.sst=e.session_start,delete e.session_start),e.session_id&&(e.sid=e.session_id,delete e.session_id),e.session_expires&&(e.sex=e.session_expires,delete e.session_expires),(!e.sex||e.sex<t)&&(e.sid=pr(),e.sst=t),e.sex=t+15e5,vc(e),{session_id:e.sid,session_start:e.sst,session_expires:e.sex}},t0=Ge(dt()),Ec=function(){var e;switch(bc()){case"cellular":e="cellular";break;case"ethernet":e="wired";break;case"wifi":e="wifi";break;case void 0:break;default:e="other"}return e},bc=function(){var e=t0.default.navigator,t=e&&(e.connection||e.mozConnection||e.webkitConnection);return t&&t.type};Ec.getConnectionFromAPI=bc;var i0=fc({a:"env",b:"beacon",c:"custom",d:"ad",e:"event",f:"experiment",i:"internal",m:"mux",n:"response",p:"player",q:"request",r:"retry",s:"session",t:"timestamp",u:"viewer",v:"video",w:"page",x:"view",y:"sub"}),gc=fc({ad:"ad",af:"affiliate",ag:"aggregate",ap:"api",al:"application",ao:"audio",ar:"architecture",as:"asset",au:"autoplay",av:"average",bi:"bitrate",bn:"brand",br:"break",bw:"browser",by:"bytes",bz:"business",ca:"cached",cb:"cancel",cc:"codec",cd:"code",cg:"category",ch:"changed",ci:"client",ck:"clicked",cl:"canceled",cn:"config",co:"count",ce:"counter",cp:"complete",cq:"creator",cr:"creative",cs:"captions",ct:"content",cu:"current",cx:"connection",cz:"context",dg:"downscaling",dm:"domain",dn:"cdn",do:"downscale",dr:"drm",dp:"dropped",du:"duration",dv:"device",dy:"dynamic",eb:"enabled",ec:"encoding",ed:"edge",en:"end",eg:"engine",em:"embed",er:"error",ep:"experiments",es:"errorcode",et:"errortext",ee:"event",ev:"events",ex:"expires",ez:"exception",fa:"failed",fi:"first",fm:"family",ft:"format",fp:"fps",fq:"frequency",fr:"frame",fs:"fullscreen",ha:"has",hb:"holdback",he:"headers",ho:"host",hn:"hostname",ht:"height",id:"id",ii:"init",in:"instance",ip:"ip",is:"is",ke:"key",la:"language",lb:"labeled",le:"level",li:"live",ld:"loaded",lo:"load",ls:"lists",lt:"latency",ma:"max",md:"media",me:"message",mf:"manifest",mi:"mime",ml:"midroll",mm:"min",mn:"manufacturer",mo:"model",mx:"mux",ne:"newest",nm:"name",no:"number",on:"on",or:"origin",os:"os",pa:"paused",pb:"playback",pd:"producer",pe:"percentage",pf:"played",pg:"program",ph:"playhead",pi:"plugin",pl:"preroll",pn:"playing",po:"poster",pp:"pip",pr:"preload",ps:"position",pt:"part",py:"property",px:"pop",pz:"plan",ra:"rate",rd:"requested",re:"rebuffer",rf:"rendition",rg:"range",rm:"remote",ro:"ratio",rp:"response",rq:"request",rs:"requests",sa:"sample",sd:"skipped",se:"session",sh:"shift",sk:"seek",sm:"stream",so:"source",sq:"sequence",sr:"series",ss:"status",st:"start",su:"startup",sv:"server",sw:"software",sy:"severity",ta:"tag",tc:"tech",te:"text",tg:"target",th:"throughput",ti:"time",tl:"total",to:"to",tt:"title",ty:"type",ug:"upscaling",un:"universal",up:"upscale",ur:"url",us:"user",va:"variant",vd:"viewed",vi:"video",ve:"version",vw:"view",vr:"viewer",wd:"width",wa:"watch",wt:"waiting"});function fc(e){var t={};for(var i in e)e.hasOwnProperty(i)&&(t[e[i]]=i);return t}function nl(e){var t={},i={};return Object.keys(e).forEach(function(a){var r=!1;if(e.hasOwnProperty(a)&&e[a]!==void 0){var n=a.split("_"),s=n[0],o=i0[s];o||(re.info("Data key word `"+n[0]+"` not expected in "+a),o=s+"_"),n.splice(1).forEach(function(l){l==="url"&&(r=!0),gc[l]?o+=gc[l]:Number.isInteger(Number(l))?o+=l:(re.info("Data key word `"+l+"` not expected in "+a),o+="_"+l+"_")}),r?i[o]=e[a]:t[o]=e[a]}}),Object.assign(t,i)}var Ri=Ge(dt()),a0=Ge(Ju()),r0={maxBeaconSize:300,maxQueueLength:3600,baseTimeBetweenBeacons:1e4,maxPayloadKBSize:500},n0=["hb","requestcompleted","requestfailed","requestcanceled"],jt=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this._beaconUrl=e||"https://img.litix.io",this._eventQueue=[],this._postInFlight=!1,this._resendAfterPost=!1,this._failureCount=0,this._sendTimeout=!1,this._options=Object.assign({},r0,t)};jt.prototype.queueEvent=function(e,t){var i=Object.assign({},t);return(this._eventQueue.length<=this._options.maxQueueLength||e==="eventrateexceeded")&&(this._eventQueue.push(i),this._sendTimeout||this._startBeaconSending(),this._eventQueue.length<=this._options.maxQueueLength)},jt.prototype.flushEvents=function(){var e=arguments.length>0&&arguments[0]!==void 0&&arguments[0];if(e&&this._eventQueue.length===1)return void this._eventQueue.pop();this._eventQueue.length&&this._sendBeaconQueue(),this._startBeaconSending()},jt.prototype.destroy=function(){var e=arguments.length>0&&arguments[0]!==void 0&&arguments[0];this.destroyed=!0,e?this._clearBeaconQueue():this.flushEvents(),Ri.default.clearTimeout(this._sendTimeout)},jt.prototype._clearBeaconQueue=function(){var e=this._eventQueue.length>this._options.maxBeaconSize?this._eventQueue.length-this._options.maxBeaconSize:0,t=this._eventQueue.slice(e);e>0&&Object.assign(t[t.length-1],nl({mux_view_message:"event queue truncated"}));var i=this._createPayload(t);_c(this._beaconUrl,i,!0,function(){})},jt.prototype._sendBeaconQueue=function(){var e=this;if(this._postInFlight){this._resendAfterPost=!0;return}var t=this._eventQueue.slice(0,this._options.maxBeaconSize);this._eventQueue=this._eventQueue.slice(this._options.maxBeaconSize),this._postInFlight=!0;var i=this._createPayload(t),a=fe.now();_c(this._beaconUrl,i,!1,function(r,n){n?(e._eventQueue=t.concat(e._eventQueue),e._failureCount+=1,re.info("Error sending beacon: "+n)):e._failureCount=0,e._roundTripTime=fe.now()-a,e._postInFlight=!1,e._resendAfterPost&&(e._resendAfterPost=!1,e._eventQueue.length>0&&e._sendBeaconQueue())})},jt.prototype._getNextBeaconTime=function(){if(!this._failureCount)return this._options.baseTimeBetweenBeacons;var e=Math.pow(2,this._failureCount-1);return(1+(e*=Math.random()))*this._options.baseTimeBetweenBeacons},jt.prototype._startBeaconSending=function(){var e=this;Ri.default.clearTimeout(this._sendTimeout),this.destroyed||(this._sendTimeout=Ri.default.setTimeout(function(){e._eventQueue.length&&e._sendBeaconQueue(),e._startBeaconSending()},this._getNextBeaconTime()))},jt.prototype._createPayload=function(e){var t=this,i={transmission_timestamp:Math.round(fe.now())};this._roundTripTime&&(i.rtt_ms=Math.round(this._roundTripTime));var a,r,n,s=function(){n=(a=JSON.stringify({metadata:i,events:r||e})).length/1024},o=function(){return n<=t._options.maxPayloadKBSize};return s(),o()||(re.info("Payload size is too big ("+n+" kb). Removing unnecessary events."),r=e.filter(function(l){return n0.indexOf(l.e)===-1}),s()),o()||(re.info("Payload size still too big ("+n+" kb). Cropping fields.."),r.forEach(function(l){for(var d in l){var u=l[d];typeof u=="string"&&u.length>51200&&(l[d]=u.substring(0,51200))}}),s()),a};var va,s0=typeof a0.default.exitPictureInPicture=="function"?function(e){return e.length<=57344}:function(e){return!1},_c=function(e,t,i,a){if(i&&navigator&&navigator.sendBeacon&&navigator.sendBeacon(e,t))return void a();if(Ri.default.fetch)return void Ri.default.fetch(e,{method:"POST",body:t,headers:{"Content-Type":"text/plain"},keepalive:s0(t)}).then(function(n){return a(null,n.ok?null:"Error")}).catch(function(n){return a(null,n)});if(Ri.default.XMLHttpRequest){var r=new Ri.default.XMLHttpRequest;r.onreadystatechange=function(){if(r.readyState===4)return a(null,r.status!==200?"error":void 0)},r.open("POST",e),r.setRequestHeader("Content-Type","text/plain"),r.send(t);return}a()},o0=["env_key","view_id","view_sequence_number","player_sequence_number","beacon_domain","player_playhead_time","viewer_time","mux_api_version","event","video_id","player_instance_id","player_error_code","player_error_message","player_error_context","player_error_severity","player_error_business_exception"],l0=["adplay","adplaying","adpause","adfirstquartile","admidpoint","adthirdquartile","adended","adresponse","adrequest"],d0=["ad_id","ad_creative_id","ad_universal_id"],u0=["viewstart","error","ended","viewend"],c0=(function(){function e(t,i){var a,r,n,s,o,l,d,u,c,m,p,b,g,E,v,T,A,k,R,w=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};Ce(this,e),D(this,"mux",void 0),D(this,"envKey",void 0),D(this,"options",void 0),D(this,"eventQueue",void 0),D(this,"sampleRate",void 0),D(this,"disableCookies",void 0),D(this,"respectDoNotTrack",void 0),D(this,"previousBeaconData",void 0),D(this,"lastEventTime",void 0),D(this,"rateLimited",void 0),D(this,"pageLevelData",void 0),D(this,"viewerData",void 0),this.mux=t,this.envKey=i,this.options=w,this.previousBeaconData=null,this.lastEventTime=0,this.rateLimited=!1,this.eventQueue=new jt((a=this.envKey,n=(r=this.options).beaconCollectionDomain,s=r.beaconDomain,n?"https://"+n:(a=a||"inferred").match(/^[a-z0-9]+$/)?"https://"+a+"."+(s||"litix.io"):"https://img.litix.io/a.gif")),this.sampleRate=(A=this.options.sampleRate)!=null?A:1,this.disableCookies=(k=this.options.disableCookies)!=null&&k,this.respectDoNotTrack=(R=this.options.respectDoNotTrack)!=null&&R,this.previousBeaconData=null,this.lastEventTime=0,this.rateLimited=!1,this.pageLevelData={mux_api_version:this.mux.API_VERSION,mux_embed:this.mux.NAME,mux_embed_version:this.mux.VERSION,viewer_application_name:(o=this.options.platform)==null?void 0:o.name,viewer_application_version:(l=this.options.platform)==null?void 0:l.version,viewer_application_engine:(d=this.options.platform)==null?void 0:d.layout,viewer_device_name:(u=this.options.platform)==null?void 0:u.product,viewer_device_category:"",viewer_device_manufacturer:(c=this.options.platform)==null?void 0:c.manufacturer,viewer_os_family:(p=this.options.platform)==null||(m=p.os)==null?void 0:m.family,viewer_os_architecture:(g=this.options.platform)==null||(b=g.os)==null?void 0:b.architecture,viewer_os_version:(v=this.options.platform)==null||(E=v.os)==null?void 0:E.version,viewer_connection_type:Ec(),page_url:rl.default===null||rl.default===void 0||(T=rl.default.location)==null?void 0:T.href},this.viewerData=this.disableCookies?{}:JE()}return yt(e,[{key:"send",value:function(t,i){if(!(!t||!(i!=null&&i.view_id))){if(this.respectDoNotTrack&&Jo())return re.info("Not sending `"+t+"` because Do Not Track is enabled");if(!i||typeof i!="object")return re.error("A data object was expected in send() but was not provided");var a=this.disableCookies?{}:e0(),r=tl(Ln({},this.pageLevelData,i,a,this.viewerData),{event:t,env_key:this.envKey});r.user_id&&(r.viewer_user_id=r.user_id,delete r.user_id);var n,s=((n=r.mux_sample_number)!=null?n:0)>=this.sampleRate,o=nl(this._deduplicateBeaconData(t,r));if(this.lastEventTime=this.mux.utils.now(),s)return re.info("Not sending event due to sample rate restriction",t,r,o);if(this.envKey||re.info("Missing environment key (envKey) - beacons will be dropped if the video source is not a valid mux video URL",t,r,o),!this.rateLimited){if(re.info("Sending event",t,r,o),this.rateLimited=!this.eventQueue.queueEvent(t,o),this.mux.WINDOW_UNLOADING&&t==="viewend")this.eventQueue.destroy(!0);else if(this.mux.WINDOW_HIDDEN&&t==="hb"?this.eventQueue.flushEvents(!0):u0.indexOf(t)>=0&&this.eventQueue.flushEvents(),this.rateLimited)return r.event="eventrateexceeded",o=nl(r),this.eventQueue.queueEvent(r.event,o),re.error("Beaconing disabled due to rate limit.")}}}},{key:"destroy",value:function(){this.eventQueue.destroy(!1)}},{key:"_deduplicateBeaconData",value:function(t,i){var a=this,r={},n=i.view_id;if(n==="-1"||t==="viewstart"||t==="viewend"||!this.previousBeaconData||this.mux.utils.now()-this.lastEventTime>=6e5)r=Ln({},i),n&&(this.previousBeaconData=r),n&&t==="viewend"&&(this.previousBeaconData=null);else{var s=t.indexOf("request")===0;Object.entries(i).forEach(function(o){var l=Gt(o,2),d=l[0],u=l[1];a.previousBeaconData&&(u!==a.previousBeaconData[d]||o0.indexOf(d)>-1||a.objectHasChanged(s,d,u,a.previousBeaconData[d])||a.eventRequiresKey(t,d))&&(r[d]=u,a.previousBeaconData[d]=u)})}return r}},{key:"objectHasChanged",value:function(t,i,a,r){return!!t&&i.indexOf("request_")===0&&(i==="request_response_headers"||typeof a!="object"||typeof r!="object"||Object.keys(a||{}).length!==Object.keys(r||{}).length)}},{key:"eventRequiresKey",value:function(t,i){return!!(t==="renditionchange"&&i.indexOf("video_source_")===0||d0.includes(i)&&l0.includes(t))}}]),e})(),h0=function e(t){Ce(this,e);var i=0,a=0,r=0,n=0,s=0,o=0,l=0;t.on("requestcompleted",function(d,u){var c,m,p=u.request_start,b=u.request_response_start,g=u.request_response_end,E=u.request_bytes_loaded;if(n++,b?(c=b-(p!=null?p:0),m=(g!=null?g:0)-b):m=(g!=null?g:0)-(p!=null?p:0),m>0&&E&&E>0){var v=E/m*8e3;s++,a+=E,r+=m,t.data.view_min_request_throughput=Math.min(t.data.view_min_request_throughput||1/0,v),t.data.view_average_request_throughput=a/r*8e3,t.data.view_request_count=n,c>0&&(i+=c,t.data.view_max_request_latency=Math.max(t.data.view_max_request_latency||0,c),t.data.view_average_request_latency=i/s)}}),t.on("requestfailed",function(d,u){n++,o++,t.data.view_request_count=n,t.data.view_request_failed_count=o}),t.on("requestcanceled",function(d,u){n++,l++,t.data.view_request_count=n,t.data.view_request_canceled_count=l})},m0=function e(t){var i=this;Ce(this,e),D(this,"_lastEventTime",void 0),t.on("before*",function(a,r){var n=r.viewer_time,s=fe.now(),o=i._lastEventTime;if(i._lastEventTime=s,o&&s-o>36e5){var l=Object.keys(t.data).reduce(function(u,c){return c.indexOf("video_")===0?Object.assign(u,D({},c,t.data[c])):u},{});t.mux.log.info("Received event after at least an hour inactivity, creating a new view");var d=t.playbackHeartbeat._playheadShouldBeProgressing;t._resetView(Object.assign({viewer_time:n},l)),t.playbackHeartbeat._playheadShouldBeProgressing=d,t.playbackHeartbeat._playheadShouldBeProgressing&&a.type!=="play"&&a.type!=="adbreakstart"&&(t.emit("play",{viewer_time:n}),a.type!=="playing"&&t.emit("playing",{viewer_time:n}))}})},p0=["viewstart","ended","loadstart","pause","play","playing","ratechange","waiting","adplay","adpause","adended","aderror","adplaying","adrequest","adresponse","adbreakstart","adbreakend","adfirstquartile","admidpoint","adthirdquartile","rebufferstart","rebufferend","seeked","error","hb","requestcompleted","requestfailed","requestcanceled","renditionchange"],v0=new Set(["requestcompleted","requestfailed","requestcanceled"]),E0=(function(e){if(typeof e!="function"&&e!==null)throw TypeError("Super expression must either be null or a function");a.prototype=Object.create(e&&e.prototype,{constructor:{value:a,writable:!0,configurable:!0}}),e&&nc(a,e);var t,i=(t=(function(){if(typeof Reflect=="undefined"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}})(),function(){var r,n=vr(a);return r=t?Reflect.construct(n,arguments,vr(this).constructor):n.apply(this,arguments),r&&(Yu(r)==="object"||typeof r=="function")?r:K(this)});function a(r,n,s){Ce(this,a),D(K(o=i.call(this)),"DOM_CONTENT_LOADED_EVENT_END",void 0),D(K(o),"NAVIGATION_START",void 0),D(K(o),"_destroyed",void 0),D(K(o),"_heartBeatTimeout",void 0),D(K(o),"adTracker",void 0),D(K(o),"dashjs",void 0),D(K(o),"data",void 0),D(K(o),"disablePlayheadRebufferTracking",void 0),D(K(o),"disableRebufferTracking",void 0),D(K(o),"errorTracker",void 0),D(K(o),"errorTranslator",void 0),D(K(o),"emitTranslator",void 0),D(K(o),"getAdData",void 0),D(K(o),"getPlayheadTime",void 0),D(K(o),"getStateData",void 0),D(K(o),"stateDataTranslator",void 0),D(K(o),"hlsjs",void 0),D(K(o),"id",void 0),D(K(o),"longResumeTracker",void 0),D(K(o),"minimumRebufferDuration",void 0),D(K(o),"mux",void 0),D(K(o),"playbackEventDispatcher",void 0),D(K(o),"playbackHeartbeat",void 0),D(K(o),"playbackHeartbeatTime",void 0),D(K(o),"playheadTime",void 0),D(K(o),"seekingTracker",void 0),D(K(o),"sustainedRebufferThreshold",void 0),D(K(o),"watchTimeTracker",void 0),D(K(o),"currentFragmentPDT",void 0),D(K(o),"currentFragmentStart",void 0),o.DOM_CONTENT_LOADED_EVENT_END=Dn.domContentLoadedEventEnd(),o.NAVIGATION_START=Dn.navigationStart(),o.mux=r,o.id=n,s!=null&&s.beaconDomain&&o.mux.log.warn("The `beaconDomain` setting has been deprecated in favor of `beaconCollectionDomain`. Please change your integration to use `beaconCollectionDomain` instead of `beaconDomain`."),(s=Object.assign({debug:!1,minimumRebufferDuration:250,sustainedRebufferThreshold:1e3,playbackHeartbeatTime:25,beaconDomain:"litix.io",sampleRate:1,disableCookies:!1,respectDoNotTrack:!1,disableRebufferTracking:!1,disablePlayheadRebufferTracking:!1,errorTranslator:function(c){return c},emitTranslator:function(){for(var c=arguments.length,m=Array(c),p=0;p<c;p++)m[p]=arguments[p];return m},stateDataTranslator:function(c){return c}},s)).data=s.data||{},s.data.property_key&&(s.data.env_key=s.data.property_key,delete s.data.property_key),re.level=s.debug?Ii.DEBUG:Ii.WARN,o.getPlayheadTime=s.getPlayheadTime,o.getStateData=s.getStateData||function(){return{}},o.getAdData=s.getAdData||function(){},o.minimumRebufferDuration=s.minimumRebufferDuration,o.sustainedRebufferThreshold=s.sustainedRebufferThreshold,o.playbackHeartbeatTime=s.playbackHeartbeatTime,o.disableRebufferTracking=s.disableRebufferTracking,o.disableRebufferTracking&&o.mux.log.warn("Disabling rebuffer tracking. This should only be used in specific circumstances as a last resort when your player is known to unreliably track rebuffering."),o.disablePlayheadRebufferTracking=s.disablePlayheadRebufferTracking,o.errorTranslator=s.errorTranslator,o.emitTranslator=s.emitTranslator,o.stateDataTranslator=s.stateDataTranslator,o.playbackEventDispatcher=new c0(r,s.data.env_key,s),o.data={player_instance_id:pr(),mux_sample_rate:s.sampleRate,beacon_domain:s.beaconCollectionDomain||s.beaconDomain},o.data.view_sequence_number=1,o.data.player_sequence_number=1;var o,l=(function(){this.data.view_start===void 0&&(this.data.view_start=this.mux.utils.now(),this.emit("viewstart"))}).bind(K(o));if(o.on("viewinit",function(c,m){this._resetVideoData(),this._resetViewData(),this._resetErrorData(),this._updateStateData(),Object.assign(this.data,m),this._initializeViewData(),this.one("play",l),this.one("adbreakstart",l)}),o.on("videochange",function(c,m){this._resetView(m)}),o.on("programchange",function(c,m){this.data.player_is_paused&&this.mux.log.warn("The `programchange` event is intended to be used when the content changes mid playback without the video source changing, however the video is not currently playing. If the video source is changing please use the videochange event otherwise you will lose startup time information."),this._resetView(Object.assign(m,{view_program_changed:!0})),l(),this.emit("play"),this.emit("playing")}),o.on("fragmentchange",function(c,m){this.currentFragmentPDT=m.currentFragmentPDT,this.currentFragmentStart=m.currentFragmentStart}),o.on("destroy",o.destroy),typeof window!="undefined"&&typeof window.addEventListener=="function"&&typeof window.removeEventListener=="function"){var d=function(){var c=o.data.view_start!==void 0;o.mux.WINDOW_HIDDEN=document.visibilityState==="hidden",c&&o.mux.WINDOW_HIDDEN&&(o.data.player_is_paused||o.emit("hb"))};window.addEventListener("visibilitychange",d,!1);var u=function(c){c.persisted||o.destroy()};window.addEventListener("pagehide",u,!1),o.on("destroy",function(){window.removeEventListener("visibilitychange",d),window.removeEventListener("pagehide",u)})}return o.on("playerready",function(c,m){Object.assign(this.data,m)}),p0.forEach(function(c){o.on(c,function(m,p){c.indexOf("ad")!==0&&this._updateStateData(),Object.assign(this.data,p),this._sanitizeData()}),o.on("after"+c,function(){(c!=="error"||this.errorTracker.viewErrored)&&this.send(c)})}),o.on("viewend",function(c,m){Object.assign(o.data,m)}),o.one("playerready",function(c){var m=this.mux.utils.now();this.data.player_init_time&&(this.data.player_startup_time=m-this.data.player_init_time),!this.mux.PLAYER_TRACKED&&this.NAVIGATION_START&&(this.mux.PLAYER_TRACKED=!0,(this.data.player_init_time||this.DOM_CONTENT_LOADED_EVENT_END)&&(this.data.page_load_time=Math.min(this.data.player_init_time||1/0,this.DOM_CONTENT_LOADED_EVENT_END||1/0)-this.NAVIGATION_START)),this.send("playerready"),delete this.data.player_startup_time,delete this.data.page_load_time}),o.longResumeTracker=new m0(K(o)),o.errorTracker=new HE(K(o)),new XE(K(o)),o.seekingTracker=new jE(K(o)),o.playheadTime=new qE(K(o)),o.playbackHeartbeat=new WE(K(o)),new GE(K(o)),o.watchTimeTracker=new VE(K(o)),new FE(K(o)),o.adTracker=new ZE(K(o)),new $E(K(o)),new KE(K(o)),new YE(K(o)),new zE(K(o)),new h0(K(o)),s.hlsjs&&o.addHLSJS(s),s.dashjs&&o.addDashJS(s),o.emit("viewinit",s.data),o}return yt(a,[{key:"emit",value:function(r,n){var s,o=Object.assign({viewer_time:this.mux.utils.now()},n),l=[r,o];if(this.emitTranslator)try{l=this.emitTranslator(r,o)}catch(d){this.mux.log.warn("Exception in emit translator callback.",d)}l!=null&&l.length&&(s=rc(vr(a.prototype),"emit",this)).call.apply(s,[this].concat(ct(l)))}},{key:"destroy",value:function(){this._destroyed||(this._destroyed=!0,this.data.view_start!==void 0&&(this.emit("viewend"),this.send("viewend")),this.playbackEventDispatcher.destroy(),this.removeHLSJS(),this.removeDashJS(),window.clearTimeout(this._heartBeatTimeout))}},{key:"send",value:function(r){if(this.data.view_id){var n=Object.assign({},this.data);if(n.video_source_is_live===void 0&&(n.player_source_duration===1/0||n.video_source_duration===1/0?n.video_source_is_live=!0:(n.player_source_duration>0||n.video_source_duration>0)&&(n.video_source_is_live=!1)),n.video_source_is_live||["player_program_time","player_manifest_newest_program_time","player_live_edge_program_time","player_program_time","video_holdback","video_part_holdback","video_target_duration","video_part_target_duration"].forEach(function(l){n[l]=void 0}),n.video_source_url=n.video_source_url||n.player_source_url,n.video_source_url){var s=Gt(Er(n.video_source_url),2),o=s[0];n.video_source_domain=s[1],n.video_source_hostname=o}delete n.ad_request_id,this.playbackEventDispatcher.send(r,n),this.data.view_sequence_number++,this.data.player_sequence_number++,v0.has(r)||this._restartHeartBeat(),r==="viewend"&&delete this.data.view_id}}},{key:"_resetView",value:function(r){this.emit("viewend"),this.send("viewend"),this.emit("viewinit",r)}},{key:"_updateStateData",value:function(){var r=this.getStateData();if(typeof this.stateDataTranslator=="function")try{r=this.stateDataTranslator(r)}catch(n){this.mux.log.warn("Exception in stateDataTranslator translator callback.",n)}Object.assign(this.data,r),this.playheadTime._updatePlayheadTime(),this._sanitizeData()}},{key:"_sanitizeData",value:function(){var r=this;["player_width","player_height","video_source_width","video_source_height","player_playhead_time","video_source_bitrate"].forEach(function(n){var s=parseInt(r.data[n],10);r.data[n]=isNaN(s)?void 0:s}),["player_source_url","video_source_url"].forEach(function(n){if(r.data[n]){var s=r.data[n].toLowerCase();(s.indexOf("data:")===0||s.indexOf("blob:")===0)&&(r.data[n]="MSE style URL")}})}},{key:"_resetVideoData",value:function(){var r=this;Object.keys(this.data).forEach(function(n){n.indexOf("video_")===0&&delete r.data[n]})}},{key:"_resetViewData",value:function(){var r=this;Object.keys(this.data).forEach(function(n){n.indexOf("view_")===0&&delete r.data[n]}),this.data.view_sequence_number=1}},{key:"_resetErrorData",value:function(){delete this.data.player_error_code,delete this.data.player_error_message,delete this.data.player_error_context,delete this.data.player_error_severity,delete this.data.player_error_business_exception}},{key:"_initializeViewData",value:function(){var r=this,n=this.data.view_id=pr(),s=function(){n===r.data.view_id&&_e(r.data,"player_view_count",1)};this.data.player_is_paused?this.one("play",s):s()}},{key:"_restartHeartBeat",value:function(){var r=this;window.clearTimeout(this._heartBeatTimeout),this._heartBeatTimeout=window.setTimeout(function(){r.data.player_is_paused||r.emit("hb")},1e4)}},{key:"addHLSJS",value:function(r){return r.hlsjs?this.hlsjs?void this.mux.log.warn("An instance of HLS.js is already being monitored for this player."):(this.hlsjs=r.hlsjs,void LE(this.mux,this.id,r.hlsjs,{},r.Hls||window.Hls)):void this.mux.log.warn("You must pass a valid hlsjs instance in order to track it.")}},{key:"removeHLSJS",value:function(){this.hlsjs&&(ME(this.hlsjs),this.hlsjs=void 0)}},{key:"addDashJS",value:function(r){return r.dashjs?this.dashjs?void this.mux.log.warn("An instance of Dash.js is already being monitored for this player."):(this.dashjs=r.dashjs,void PE(this.mux,this.id,r.dashjs)):void this.mux.log.warn("You must pass a valid dashjs instance in order to track it.")}},{key:"removeDashJS",value:function(){this.dashjs&&(UE(this.dashjs),this.dashjs=void 0)}}]),a})(BE),gr=Ge(Ju()),b0=["loadstart","pause","play","playing","seeking","seeked","timeupdate","ratechange","stalled","waiting","error","ended"],g0={1:"MEDIA_ERR_ABORTED",2:"MEDIA_ERR_NETWORK",3:"MEDIA_ERR_DECODE",4:"MEDIA_ERR_SRC_NOT_SUPPORTED"},fr=Ge(dt());fr.default&&fr.default.WeakMap&&(va=new WeakMap);var Ci={TARGET_DURATION:"#EXT-X-TARGETDURATION",PART_INF:"#EXT-X-PART-INF",SERVER_CONTROL:"#EXT-X-SERVER-CONTROL",INF:"#EXTINF",PROGRAM_DATE_TIME:"#EXT-X-PROGRAM-DATE-TIME",VERSION:"#EXT-X-VERSION",SESSION_DATA:"#EXT-X-SESSION-DATA"},Nn=function(e){return this.buffer="",this.manifest={segments:[],serverControl:{},sessionData:{}},this.currentUri={},this.process(e),this.manifest};Nn.prototype.process=function(e){var t;for(this.buffer+=e,t=this.buffer.indexOf(`
`);t>-1;t=this.buffer.indexOf(`
`))this.processLine(this.buffer.substring(0,t)),this.buffer=this.buffer.substring(t+1)},Nn.prototype.processLine=function(e){var t=e.indexOf(":"),i=T0(e,t),a=i[0],r=i.length===2?ol(i[1]):void 0;if(a[0]!=="#")this.currentUri.uri=a,this.manifest.segments.push(this.currentUri),!this.manifest.targetDuration||"duration"in this.currentUri||(this.currentUri.duration=this.manifest.targetDuration),this.currentUri={};else switch(a){case Ci.TARGET_DURATION:if(!isFinite(r)||r<0)return;this.manifest.targetDuration=r,this.setHoldBack();break;case Ci.PART_INF:sl(this.manifest,i),this.manifest.partInf.partTarget&&(this.manifest.partTargetDuration=this.manifest.partInf.partTarget),this.setHoldBack();break;case Ci.SERVER_CONTROL:sl(this.manifest,i),this.setHoldBack();break;case Ci.INF:r===0?this.currentUri.duration=.01:r>0&&(this.currentUri.duration=r);break;case Ci.PROGRAM_DATE_TIME:var n=new Date(r);this.manifest.dateTimeString||(this.manifest.dateTimeString=r,this.manifest.dateTimeObject=n),this.currentUri.dateTimeString=r,this.currentUri.dateTimeObject=n;break;case Ci.VERSION:sl(this.manifest,i);break;case Ci.SESSION_DATA:var s=oc(A0(i[1]));Object.assign(this.manifest.sessionData,s)}},Nn.prototype.setHoldBack=function(){var e=this.manifest,t=e.serverControl,i=e.targetDuration,a=e.partTargetDuration;if(t){var r="holdBack",n="partHoldBack",s=i&&3*i,o=a&&2*a;i&&!t.hasOwnProperty(r)&&(t[r]=s),s&&t[r]<s&&(t[r]=s),a&&!t.hasOwnProperty(n)&&(t[n]=3*a),a&&t[n]<o&&(t[n]=o)}};var sl=function(e,t){var i,a=yc(t[0].replace("#EXT-X-",""));y0(t[1])?(i={},i=Object.assign(_0(t[1]),i)):i=ol(t[1]),e[a]=i},yc=function(e){return e.toLowerCase().replace(/-(\w)/g,function(t){return t[1].toUpperCase()})},ol=function(e){if(e.toLowerCase()==="yes"||e.toLowerCase()==="no")return e.toLowerCase()==="yes";var t=e.indexOf(":")!==-1?e:parseFloat(e);return isNaN(t)?e:t},f0=function(e){var t={},i=e.split("=");return i.length>1&&(t[yc(i[0])]=ol(i[1])),t},_0=function(e){for(var t=e.split(","),i={},a=0;t.length>a;a++)i=Object.assign(f0(t[a]),i);return i},y0=function(e){return e.indexOf("=")>-1},T0=function(e,t){return t===-1?[e]:[e.substring(0,t),e.substring(t+1)]},A0=function(e){var t={};if(e){var i=e.search(",");return[e.slice(0,i),e.slice(i+1)].forEach(function(a,r){for(var n=a.replace(/['"]+/g,"").split("="),s=0;s<n.length;s++)n[s]==="DATA-ID"&&(t["DATA-ID"]=n[1-s]),n[s]==="VALUE"&&(t.VALUE=n[1-s])}),{data:t}}},k0={safeCall:function(e,t,i,a){var r=a;if(e&&typeof e[t]=="function")try{r=e[t].apply(e,i)}catch(n){re.info("safeCall error",n)}return r},safeIncrement:_e,getComputedStyle:function(e,t){var i;return e&&t&&fr.default&&typeof fr.default.getComputedStyle=="function"?(va&&va.has(e)&&(i=va.get(e)),i||(i=fr.default.getComputedStyle(e,null),va&&va.set(e,i)),i.getPropertyValue(t)):""},secondsToMs:function(e){return Math.floor(1e3*e)},assign:Object.assign,headersStringToObject:il,cdnHeadersToRequestId:Mn,extractHostnameAndDomain:Er,extractHostname:ht,manifestParser:Nn,generateShortID:ic,generateUUID:pr,now:fe.now,findMediaElement:Cn},ye={},Tt=function(e){var t=arguments;typeof e=="string"?Tt.hasOwnProperty(e)?mr.default.setTimeout(function(){t=Array.prototype.splice.call(t,1),Tt[e].apply(null,t)},0):re.warn("`"+e+"` is an unknown task"):typeof e=="function"?mr.default.setTimeout(function(){e(Tt)},0):re.warn("`"+e+"` is invalid.")},w0={loaded:fe.now(),NAME:"mux-embed",VERSION:"5.9.0",API_VERSION:"2.1",PLAYER_TRACKED:!1,monitor:function(e,t){return(function(i,a,r){var n=Gt(Cn(a),3),s=n[0],o=n[1],l=n[2],d=i.log,u=i.utils.getComputedStyle,c=i.utils.secondsToMs;if(!s)return d.error("No element was found with the `"+o+"` query selector.");if(l!=="video"&&l!=="audio")return d.error("The element of `"+o+"` was not a media element.");s.mux&&(s.mux.destroy(),delete s.mux,d.warn("Already monitoring this video element, replacing existing event listeners")),(r=Object.assign({automaticErrorTracking:!0},r,{getPlayheadTime:function(){return c(s.currentTime)},getStateData:function(){var p,b,g=((p=this.getPlayheadTime)==null?void 0:p.call(this))||c(s.currentTime),E=this.hlsjs&&this.hlsjs.url,v=this.dashjs&&typeof this.dashjs.getSource=="function"&&this.dashjs.getSource(),T={player_is_paused:s.paused,player_width:parseInt(u(s,"width")),player_height:parseInt(u(s,"height")),player_autoplay_on:s.autoplay,player_preload_on:s.preload,player_language_code:s.lang,player_is_fullscreen:gr.default&&!!(gr.default.fullscreenElement||gr.default.webkitFullscreenElement||gr.default.mozFullScreenElement||gr.default.msFullscreenElement),video_poster_url:s.poster,video_source_url:E||v||s.currentSrc,video_source_duration:c(s.duration),video_source_height:s.videoHeight,video_source_width:s.videoWidth,view_dropped_frame_count:s==null||(b=s.getVideoPlaybackQuality)==null?void 0:b.call(s).droppedVideoFrames};if(s.getStartDate&&g>0){var A=s.getStartDate();if(A&&typeof A.getTime=="function"&&A.getTime()){var k=A.getTime();T.player_program_time=k+g,s.seekable.length>0&&(T.player_live_edge_program_time=k+s.seekable.end(s.seekable.length-1))}}return T}})).data=Object.assign({player_software:"HTML5 Video Element",player_mux_plugin_name:"VideoElementMonitor",player_mux_plugin_version:i.VERSION},r.data),s.mux=s.mux||{},s.mux.deleted=!1,s.mux.emit=function(p,b){i.emit(o,p,b)},s.mux.updateData=function(p){s.mux.emit("hb",p)};var m=function(){d.error("The monitor for this video element has already been destroyed.")};s.mux.destroy=function(){Object.keys(s.mux.listeners).forEach(function(p){s.removeEventListener(p,s.mux.listeners[p],!1)}),delete s.mux.listeners,s.mux.destroy=m,s.mux.swapElement=m,s.mux.emit=m,s.mux.addHLSJS=m,s.mux.addDashJS=m,s.mux.removeHLSJS=m,s.mux.removeDashJS=m,s.mux.updateData=m,s.mux.setEmitTranslator=m,s.mux.setStateDataTranslator=m,s.mux.setGetPlayheadTime=m,s.mux.deleted=!0,i.emit(o,"destroy")},s.mux.swapElement=function(p){var b=Gt(Cn(p),3),g=b[0],E=b[1],v=b[2];return g?v!=="video"&&v!=="audio"?i.log.error("The element of `"+E+"` was not a media element."):(g.muxId=s.muxId,delete s.muxId,g.mux=g.mux||{},g.mux.listeners=Object.assign({},s.mux.listeners),delete s.mux.listeners,Object.keys(g.mux.listeners).forEach(function(T){s.removeEventListener(T,g.mux.listeners[T],!1),g.addEventListener(T,g.mux.listeners[T],!1)}),g.mux.swapElement=s.mux.swapElement,g.mux.destroy=s.mux.destroy,delete s.mux,void(s=g)):i.log.error("No element was found with the `"+E+"` query selector.")},s.mux.addHLSJS=function(p){i.addHLSJS(o,p)},s.mux.addDashJS=function(p){i.addDashJS(o,p)},s.mux.removeHLSJS=function(){i.removeHLSJS(o)},s.mux.removeDashJS=function(){i.removeDashJS(o)},s.mux.setEmitTranslator=function(p){i.setEmitTranslator(o,p)},s.mux.setStateDataTranslator=function(p){i.setStateDataTranslator(o,p)},s.mux.setGetPlayheadTime=function(p){p||(p=r.getPlayheadTime),i.setGetPlayheadTime(o,p)},i.init(o,r),i.emit(o,"playerready"),s.paused||(i.emit(o,"play"),s.readyState>2&&i.emit(o,"playing")),s.mux.listeners={},b0.forEach(function(p){(p!=="error"||r.automaticErrorTracking)&&(s.mux.listeners[p]=function(){var b={};if(p==="error"){if(!s.error||s.error.code===1)return;b.player_error_code=s.error.code,b.player_error_message=g0[s.error.code]||s.error.message}i.emit(o,p,b)},s.addEventListener(p,s.mux.listeners[p],!1))})})(Tt,e,t)},destroyMonitor:function(e){var t=Gt(Cn(e),1)[0];t&&t.mux&&typeof t.mux.destroy=="function"?t.mux.destroy():re.error("A video element monitor for `"+e+"` has not been initialized via `mux.monitor`.")},addHLSJS:function(e,t){var i=ut(e);ye[i]?ye[i].addHLSJS(t):re.error("A monitor for `"+i+"` has not been initialized.")},addDashJS:function(e,t){var i=ut(e);ye[i]?ye[i].addDashJS(t):re.error("A monitor for `"+i+"` has not been initialized.")},removeHLSJS:function(e){var t=ut(e);ye[t]?ye[t].removeHLSJS():re.error("A monitor for `"+t+"` has not been initialized.")},removeDashJS:function(e){var t=ut(e);ye[t]?ye[t].removeDashJS():re.error("A monitor for `"+t+"` has not been initialized.")},init:function(e,t){Jo()&&t&&t.respectDoNotTrack&&re.info("The browser's Do Not Track flag is enabled - Mux beaconing is disabled.");var i=ut(e);ye[i]=new E0(Tt,i,t)},emit:function(e,t,i){var a=ut(e);ye[a]?(ye[a].emit(t,i),t==="destroy"&&delete ye[a]):re.error("A monitor for `"+a+"` has not been initialized.")},updateData:function(e,t){var i=ut(e);ye[i]?ye[i].emit("hb",t):re.error("A monitor for `"+i+"` has not been initialized.")},setEmitTranslator:function(e,t){var i=ut(e);ye[i]?ye[i].emitTranslator=t:re.error("A monitor for `"+i+"` has not been initialized.")},setStateDataTranslator:function(e,t){var i=ut(e);ye[i]?ye[i].stateDataTranslator=t:re.error("A monitor for `"+i+"` has not been initialized.")},setGetPlayheadTime:function(e,t){var i=ut(e);ye[i]?ye[i].getPlayheadTime=t:re.error("A monitor for `"+i+"` has not been initialized.")},checkDoNotTrack:Jo,log:re,utils:k0,events:{PLAYER_READY:"playerready",VIEW_INIT:"viewinit",VIDEO_CHANGE:"videochange",PLAY:"play",PAUSE:"pause",PLAYING:"playing",TIME_UPDATE:"timeupdate",SEEKING:"seeking",SEEKED:"seeked",REBUFFER_START:"rebufferstart",REBUFFER_END:"rebufferend",ERROR:"error",ENDED:"ended",RENDITION_CHANGE:"renditionchange",ORIENTATION_CHANGE:"orientationchange",AD_REQUEST:"adrequest",AD_RESPONSE:"adresponse",AD_BREAK_START:"adbreakstart",AD_PLAY:"adplay",AD_PLAYING:"adplaying",AD_PAUSE:"adpause",AD_FIRST_QUARTILE:"adfirstquartile",AD_MID_POINT:"admidpoint",AD_THIRD_QUARTILE:"adthirdquartile",AD_ENDED:"adended",AD_BREAK_END:"adbreakend",AD_ERROR:"aderror",REQUEST_COMPLETED:"requestcompleted",REQUEST_FAILED:"requestfailed",REQUEST_CANCELLED:"requestcanceled",HEARTBEAT:"hb",DESTROY:"destroy"},WINDOW_HIDDEN:!1,WINDOW_UNLOADING:!1};Object.assign(Tt,w0),mr.default!==void 0&&typeof mr.default.addEventListener=="function"&&mr.default.addEventListener("pagehide",function(e){e.persisted||(Tt.WINDOW_UNLOADING=!0)},!1);var G=Qo(9588).Ay,le={VIDEO:"video",DRM:"drm"},H={NETWORK_OFFLINE:2000002,NETWORK_UNKNOWN_ERROR:2e6,NETWORK_INVALID_URL:24e5,NETWORK_NOT_FOUND:2404e3,NETWORK_NOT_READY:2412e3,NETWORK_TOKEN_MISSING:2403201,NETWORK_TOKEN_MALFORMED:2412202,NETWORK_TOKEN_EXPIRED:2403210,NETWORK_TOKEN_AUD_MISSING:2403221,NETWORK_TOKEN_AUD_MISMATCH:2403222,NETWORK_TOKEN_SUB_MISMATCH:2403232,ENCRYPTED_ERROR:5e6,ENCRYPTED_UNSUPPORTED_KEY_SYSTEM:5000001,ENCRYPTED_GENERATE_REQUEST_FAILED:5000002,ENCRYPTED_UPDATE_LICENSE_FAILED:5000003,ENCRYPTED_UPDATE_SERVER_CERT_FAILED:5000004,ENCRYPTED_CDM_ERROR:5000005,ENCRYPTED_OUTPUT_RESTRICTED:5000006,ENCRYPTED_MISSING_TOKEN:5000002},xn=e=>e===le.VIDEO?"playback":e,L=class Rn extends Error{constructor(t,i=Rn.MEDIA_ERR_CUSTOM,a,r){var n;super(t),this.name="MediaError",this.code=i,this.context=r,this.fatal=a!=null?a:i>=Rn.MEDIA_ERR_NETWORK&&i<=Rn.MEDIA_ERR_ENCRYPTED,this.message||(this.message=(n=Rn.defaultMessages[this.code])!=null?n:"")}};L.MEDIA_ERR_ABORTED=1,L.MEDIA_ERR_NETWORK=2,L.MEDIA_ERR_DECODE=3,L.MEDIA_ERR_SRC_NOT_SUPPORTED=4,L.MEDIA_ERR_ENCRYPTED=5,L.MEDIA_ERR_CUSTOM=100,L.defaultMessages={1:"You aborted the media playback",2:"A network error caused the media download to fail.",3:"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.",4:"An unsupported error occurred. The server or network failed, or your browser does not support this format.",5:"The media is encrypted and there are no keys to decrypt it."};var S0=e=>e==null,ll=(e,t)=>!S0(t)&&e in t,dl={ANY:"any",MUTED:"muted"},ie={ON_DEMAND:"on-demand",LIVE:"live",UNKNOWN:"unknown"},At={MSE:"mse",NATIVE:"native"},Pn={HEADER:"header",QUERY:"query",NONE:"none"},Un=Object.values(Pn),Qt={M3U8:"application/vnd.apple.mpegurl",MP4:"video/mp4"},ul={HLS:Qt.M3U8};Object.keys(ul),[...Object.values(Qt)];var Bn={code:"en"},Te=(e,t,i,a,r=e)=>{r.addEventListener(t,i,a),e.addEventListener("teardown",()=>{r.removeEventListener(t,i)},{once:!0})},cl=e=>{let t=e.indexOf("?");return t<0?[e]:[e.slice(0,t),e.slice(t)]},Wn=e=>{let{type:t}=e;if(t){let i=t.toUpperCase();return ll(i,ul)?ul[i]:t}return I0(e)},Tc=e=>e==="VOD"?ie.ON_DEMAND:ie.LIVE,Ac=e=>e==="EVENT"?Number.POSITIVE_INFINITY:e==="VOD"?Number.NaN:0,I0=e=>{let{src:t}=e;if(!t)return"";let i="";try{i=new URL(t).pathname}catch{console.error("invalid url")}let a=i.lastIndexOf(".");if(a<0)return C0(e)?Qt.M3U8:"";let r=i.slice(a+1).toUpperCase();return ll(r,Qt)?Qt[r]:""},R0="mux.com",C0=({src:e,customDomain:t=R0})=>{let i;try{i=new URL(`${e}`)}catch{return!1}let a=i.protocol==="https:",r=i.hostname===`stream.${t}`.toLowerCase(),n=i.pathname.split("/"),s=n.length===2,o=!(n!=null&&n[1].includes("."));return a&&r&&s&&o},Ea=e=>{let t=(e!=null?e:"").split(".")[1];if(t)try{let i=t.replace(/-/g,"+").replace(/_/g,"/"),a=decodeURIComponent(atob(i).split("").map(function(r){return"%"+("00"+r.charCodeAt(0).toString(16)).slice(-2)}).join(""));return JSON.parse(a)}catch{return}},D0=({exp:e},t=Date.now())=>!e||1e3*e<t,L0=({sub:e},t)=>e!==t,M0=({aud:e},t)=>!e,O0=({aud:e},t)=>e!==t;function U(e,t=!0){var i;return new N0(t&&(i=Bn==null?void 0:Bn[e])!=null?i:e,t?Bn.code:"en")}var N0=class{constructor(e,t=(i=>(i=Bn)!=null?i:"en")()){this.message=e,this.locale=t}format(e){return this.message.replace(/\{(\w+)\}/g,(t,i)=>{var a;return(a=e[i])!=null?a:""})}toString(){return this.message}},x0=Object.values(dl),kc=e=>typeof e=="boolean"||typeof e=="string"&&x0.includes(e),P0=(e,t,i)=>{let{autoplay:a}=e,r=!1,n=!1,s=kc(a)?a:!!a,o=()=>{r||Te(t,"playing",()=>{r=!0},{once:!0})};if(o(),Te(t,"loadstart",()=>{r=!1,o(),hl(t,s)},{once:!0}),Te(t,"loadstart",()=>{i||(n=e.streamType&&e.streamType!==ie.UNKNOWN?e.streamType===ie.LIVE:!Number.isFinite(t.duration)),hl(t,s)},{once:!0}),i&&i.once(G.Events.LEVEL_LOADED,(l,d)=>{var u;n=e.streamType&&e.streamType!==ie.UNKNOWN?e.streamType===ie.LIVE:(u=d.details.live)!=null&&u}),!s){let l=()=>{!n||Number.isFinite(e.startTime)||(i!=null&&i.liveSyncPosition?t.currentTime=i.liveSyncPosition:Number.isFinite(t.seekable.end(0))&&(t.currentTime=t.seekable.end(0)))};i&&Te(t,"play",()=>{t.preload==="metadata"?i.once(G.Events.LEVEL_UPDATED,l):l()},{once:!0})}return l=>{r||hl(t,s=kc(l)?l:!!l)}},hl=(e,t)=>{if(!t)return;let i=e.muted,a=()=>e.muted=i;switch(t){case dl.ANY:e.play().catch(()=>{e.muted=!0,e.play().catch(a)});break;case dl.MUTED:e.muted=!0,e.play().catch(a);break;default:e.play().catch(()=>{})}},U0=({preload:e,src:t},i,a)=>{let r=c=>{c!=null&&["","none","metadata","auto"].includes(c)?i.setAttribute("preload",c):i.removeAttribute("preload")};if(!a)return r(e),r;let n=!1,s=!1,o=a.config.maxBufferLength,l=a.config.maxBufferSize,d=c=>{r(c);let m=c!=null?c:i.preload;s||m==="none"||(m==="metadata"?(a.config.maxBufferLength=1,a.config.maxBufferSize=1):(a.config.maxBufferLength=o,a.config.maxBufferSize=l),u())},u=()=>{!n&&t&&(n=!0,a.loadSource(t))};return Te(i,"play",()=>{s=!0,a.config.maxBufferLength=o,a.config.maxBufferSize=l,u()},{once:!0}),d(e),d},ml=e=>"time"in e?e.time:e.startTime;function pl(e,t,i,a,r,n){let s=document.createElement("track");return s.kind=t,s.label=i,a&&(s.srclang=a),r&&(s.id=r),n&&(s.default=!0),s.track.mode=["subtitles","captions"].includes(t)?"disabled":"hidden",s.setAttribute("data-removeondestroy",""),e.append(s),s.track}function _r(e,t,i){var a;return(a=Array.from(e.querySelectorAll("track")).find(r=>r.track.label===t&&r.track.kind===i))==null?void 0:a.track}async function wc(e,t,i,a){let r=_r(e,i,a);return r||((r=pl(e,a,i)).mode="hidden",await new Promise(n=>setTimeout(()=>n(void 0),0))),r.mode!=="hidden"&&(r.mode="hidden"),[...t].sort((n,s)=>ml(s)-ml(n)).forEach(n=>{var s,o;let l=n.value,d=ml(n);if("endTime"in n&&n.endTime!=null)r==null||r.addCue(new VTTCue(d,n.endTime,a==="chapters"?l:JSON.stringify(l!=null?l:null)));else{let u=Array.prototype.findIndex.call(r==null?void 0:r.cues,b=>b.startTime>=d),c=(s=r==null?void 0:r.cues)==null?void 0:s[u],m=c?c.startTime:Number.isFinite(e.duration)?e.duration:Number.MAX_SAFE_INTEGER,p=(o=r==null?void 0:r.cues)==null?void 0:o[u-1];p&&(p.endTime=d),r==null||r.addCue(new VTTCue(d,m,a==="chapters"?l:JSON.stringify(l!=null?l:null)))}}),e.textTracks.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),r}var vl="cuepoints",Sc=Object.freeze({label:vl});async function Ic(e,t,i=Sc){return wc(e,t,i.label,"metadata")}var El=e=>({time:e.startTime,value:JSON.parse(e.text)});function Rc(e,t={label:vl}){var i,a;let r=_r(e,t.label,"metadata");if(!((i=r==null?void 0:r.activeCues)!=null&&i.length))return;if(r.activeCues.length===1)return El(r.activeCues[0]);let{currentTime:n}=e;return El(Array.prototype.find.call((a=r.activeCues)!=null?a:[],({startTime:s,endTime:o})=>s<=n&&o>n)||r.activeCues[0])}async function B0(e,t=Sc){return new Promise(i=>{Te(e,"loadstart",async()=>{let a=await Ic(e,[],t);Te(e,"cuechange",()=>{let r=Rc(e);if(r){let n=new CustomEvent("cuepointchange",{composed:!0,bubbles:!0,detail:r});e.dispatchEvent(n)}},{},a),i(a)})})}var bl="chapters",Cc=Object.freeze({label:bl}),gl=e=>({startTime:e.startTime,endTime:e.endTime,value:e.text});async function Dc(e,t,i=Cc){return wc(e,t,i.label,"chapters")}function Lc(e,t={label:bl}){var i,a;let r=_r(e,t.label,"chapters");if(!((i=r==null?void 0:r.activeCues)!=null&&i.length))return;if(r.activeCues.length===1)return gl(r.activeCues[0]);let{currentTime:n}=e;return gl(Array.prototype.find.call((a=r.activeCues)!=null?a:[],({startTime:s,endTime:o})=>s<=n&&o>n)||r.activeCues[0])}async function W0(e,t=Cc){return new Promise(i=>{Te(e,"loadstart",async()=>{let a=await Dc(e,[],t);Te(e,"cuechange",()=>{let r=Lc(e);if(r){let n=new CustomEvent("chapterchange",{composed:!0,bubbles:!0,detail:r});e.dispatchEvent(n)}},{},a),i(a)})})}var yr={VIDEO:"v",THUMBNAIL:"t",STORYBOARD:"s",DRM:"d"},H0=e=>e===le.VIDEO?yr.VIDEO:e===le.DRM?yr.DRM:void 0,V0=(e,t)=>{var i,a;let r=xn(e),n=`${r}Token`;return(i=t.tokens)!=null&&i[r]?(a=t.tokens)==null?void 0:a[r]:ll(n,t)?t[n]:void 0},Hn=(e,t,i,a,r=!1,n=!(s=>(s=globalThis.navigator)==null?void 0:s.onLine)())=>{var s,o;if(n){let v=U("Your device appears to be offline",r),T=L.MEDIA_ERR_NETWORK,A=new L(v,T,!1,void 0);return A.errorCategory=t,A.muxCode=H.NETWORK_OFFLINE,A.data=e,A}let l="status"in e?e.status:e.code,d=Date.now(),u=L.MEDIA_ERR_NETWORK;if(l===200)return;let c=xn(t),m=V0(t,i),p=H0(t),[b]=cl((s=i.playbackId)!=null?s:"");if(!l||!b)return;let g=Ea(m);if(m&&!g){let v=new L(U("The {tokenNamePrefix}-token provided is invalid or malformed.",r).format({tokenNamePrefix:c}),u,!0,U("Compact JWT string: {token}",r).format({token:m}));return v.errorCategory=t,v.muxCode=H.NETWORK_TOKEN_MALFORMED,v.data=e,v}if(l>=500){let v=new L("",u,a==null||a);return v.errorCategory=t,v.muxCode=H.NETWORK_UNKNOWN_ERROR,v}if(l===403)if(g){if(D0(g,d)){let v={timeStyle:"medium",dateStyle:"medium"},T=new L(U("The video\u2019s secured {tokenNamePrefix}-token has expired.",r).format({tokenNamePrefix:c}),u,!0,U("Expired at: {expiredDate}. Current time: {currentDate}.",r).format({expiredDate:new Intl.DateTimeFormat("en",v).format((o=g.exp)!=null?o:0),currentDate:new Intl.DateTimeFormat("en",v).format(d)}));return T.errorCategory=t,T.muxCode=H.NETWORK_TOKEN_EXPIRED,T.data=e,T}if(L0(g,b)){let v=new L(U("The video\u2019s playback ID does not match the one encoded in the {tokenNamePrefix}-token.",r).format({tokenNamePrefix:c}),u,!0,U("Specified playback ID: {playbackId} and the playback ID encoded in the {tokenNamePrefix}-token: {tokenPlaybackId}",r).format({tokenNamePrefix:c,playbackId:b,tokenPlaybackId:g.sub}));return v.errorCategory=t,v.muxCode=H.NETWORK_TOKEN_SUB_MISMATCH,v.data=e,v}if(M0(g,p)){let v=new L(U("The {tokenNamePrefix}-token is formatted with incorrect information.",r).format({tokenNamePrefix:c}),u,!0,U("The {tokenNamePrefix}-token has no aud value. aud value should be {expectedAud}.",r).format({tokenNamePrefix:c,expectedAud:p}));return v.errorCategory=t,v.muxCode=H.NETWORK_TOKEN_AUD_MISSING,v.data=e,v}if(O0(g,p)){let v=new L(U("The {tokenNamePrefix}-token is formatted with incorrect information.",r).format({tokenNamePrefix:c}),u,!0,U("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.",r).format({tokenNamePrefix:c,expectedAud:p,aud:g.aud}));return v.errorCategory=t,v.muxCode=H.NETWORK_TOKEN_AUD_MISMATCH,v.data=e,v}}else{let v=new L(U("Authorization error trying to access this {category} URL. If this is a signed URL, you might need to provide a {tokenNamePrefix}-token.",r).format({tokenNamePrefix:c,category:t}),u,a==null||a,U("Specified playback ID: {playbackId}",r).format({playbackId:b}));return v.errorCategory=t,v.muxCode=H.NETWORK_TOKEN_MISSING,v.data=e,v}if(l===412){let v=new L(U("This playback-id may belong to a live stream that is not currently active or an asset that is not ready.",r),u,a==null||a,U("Specified playback ID: {playbackId}",r).format({playbackId:b}));return v.errorCategory=t,v.muxCode=H.NETWORK_NOT_READY,v.data=e,v}if(l===404){let v=new L(U("This URL or playback-id does not exist. You may have used an Asset ID or an ID from a different resource.",r),u,a==null||a,U("Specified playback ID: {playbackId}",r).format({playbackId:b}));return v.errorCategory=t,v.muxCode=H.NETWORK_NOT_FOUND,v.data=e,v}if(l===400){let v=new L(U("The URL or playback-id was invalid. You may have used an invalid value as a playback-id."),u,a==null||a,U("Specified playback ID: {playbackId}",r).format({playbackId:b}));return v.errorCategory=t,v.muxCode=H.NETWORK_INVALID_URL,v.data=e,v}let E=new L("",u,a==null||a);return E.errorCategory=t,E.muxCode=H.NETWORK_UNKNOWN_ERROR,E.data=e,E},Mc=G.DefaultConfig.capLevelController,Oc=class mE extends Mc{constructor(t){super(t)}get levels(){var t;return(t=this.hls.levels)!=null?t:[]}getValidLevels(t){return this.levels.filter((i,a)=>this.isLevelAllowed(i)&&a<=t)}getMaxLevel(t){let i=super.getMaxLevel(t),a=this.getValidLevels(t);if(!a[i])return i;let r=Math.min(a[i].width,a[i].height),n=mE.minMaxResolution;return r>=n?i:Mc.getMaxLevelByMediaSize(a,16/9*n,n)}};Oc.minMaxResolution=720;var Nc,xc,Pc,Uc,Bc,Wc,Vn={FAIRPLAY:"fairplay",PLAYREADY:"playready",WIDEVINE:"widevine"},F0=e=>e.includes("fps")?Vn.FAIRPLAY:e.includes("playready")?Vn.PLAYREADY:e.includes("widevine")?Vn.WIDEVINE:void 0,q0=async e=>fetch(e).then(t=>t.status!==200?Promise.reject(t):t.text()).then(t=>fetch(t.split(`
`).find((i,a,r)=>a&&r[a-1].startsWith("#EXT-X-STREAM-INF"))).then(i=>i.status!==200?Promise.reject(i):i.text()).then(i=>i.split(`
`))),K0=e=>{var t,i,a;let r=(i=((t=e.find(l=>l.startsWith("#EXT-X-PLAYLIST-TYPE")))!=null?t:"").split(":")[1])==null?void 0:i.trim(),n=Tc(r),s=Ac(r),o;if(n===ie.LIVE){let l=e.find(d=>d.startsWith("#EXT-X-PART-INF"));if(l)o=2*l.split(":")[1].split("=")[1];else{let d=e.find(c=>c.startsWith("#EXT-X-TARGETDURATION")),u=(a=d==null?void 0:d.split(":"))==null?void 0:a[1];o=(u!=null?u:6)*3}}return{streamType:n,targetLiveWindow:s,liveEdgeStartOffset:o}},$0=async(e,t)=>t===Qt.MP4?{streamType:ie.ON_DEMAND,targetLiveWindow:Number.NaN,liveEdgeStartOffset:void 0}:t===Qt.M3U8?K0(await q0(e)):(console.error(`Media type ${t} is an unrecognized or unsupported type for src ${e}.`),{streamType:void 0,targetLiveWindow:void 0,liveEdgeStartOffset:void 0}),Y0=async(e,t,i=Wn({src:e}))=>{var a,r,n;let{streamType:s,targetLiveWindow:o,liveEdgeStartOffset:l}=await $0(e,i);((a=De.get(t))!=null?a:{}).liveEdgeStartOffset=l,((r=De.get(t))!=null?r:{}).targetLiveWindow=o,t.dispatchEvent(new CustomEvent("targetlivewindowchange",{composed:!0,bubbles:!0})),((n=De.get(t))!=null?n:{}).streamType=s,t.dispatchEvent(new CustomEvent("streamtypechange",{composed:!0,bubbles:!0}))},G0=e=>{var t;let i=e.type,a=Tc(i),r=Ac(i),n,s=!!((t=e.partList)!=null&&t.length);return a===ie.LIVE&&(n=s?2*e.partTarget:3*e.targetduration),{streamType:a,targetLiveWindow:r,liveEdgeStartOffset:n,lowLatency:s}},j0=(e,t,i)=>{var a,r,n,s,o,l,d,u;let{streamType:c,targetLiveWindow:m,liveEdgeStartOffset:p,lowLatency:b}=G0(e);if(c===ie.LIVE){b?(i.config.backBufferLength=(a=i.userConfig.backBufferLength)!=null?a:4,i.config.maxFragLookUpTolerance=(r=i.userConfig.maxFragLookUpTolerance)!=null?r:.001,i.config.abrBandWidthUpFactor=(n=i.userConfig.abrBandWidthUpFactor)!=null?n:i.config.abrBandWidthFactor):i.config.backBufferLength=(s=i.userConfig.backBufferLength)!=null?s:8;let g=Object.freeze({get length(){return t.seekable.length},start:E=>t.seekable.start(E),end(E){var v;return E>this.length||E<0||Number.isFinite(t.duration)?t.seekable.end(E):(v=i.liveSyncPosition)!=null?v:t.seekable.end(E)}});((o=De.get(t))!=null?o:{}).seekable=g}((l=De.get(t))!=null?l:{}).liveEdgeStartOffset=p,((d=De.get(t))!=null?d:{}).targetLiveWindow=m,t.dispatchEvent(new CustomEvent("targetlivewindowchange",{composed:!0,bubbles:!0})),((u=De.get(t))!=null?u:{}).streamType=c,t.dispatchEvent(new CustomEvent("streamtypechange",{composed:!0,bubbles:!0}))},Q0=(xc=(Nc=globalThis==null?void 0:globalThis.navigator)==null?void 0:Nc.userAgent)!=null?xc:"",Z0=(Bc=(Uc=(Pc=globalThis==null?void 0:globalThis.navigator)==null?void 0:Pc.userAgentData)==null?void 0:Uc.platform)!=null?Bc:"",z0=Q0.toLowerCase().includes("android")||["x11","android"].some(e=>Z0.toLowerCase().includes(e)),De=new WeakMap,li="mux.com",Hc=(Wc=G.isSupported)==null?void 0:Wc.call(G),fl=()=>Tt.utils.now(),X0=Tt.utils.generateUUID,_l=({playbackId:e,customDomain:t=li,maxResolution:i,minResolution:a,renditionOrder:r,programStartTime:n,programEndTime:s,assetStartTime:o,assetEndTime:l,playbackToken:d,tokens:{playback:u=d}={},extraSourceParams:c={}}={})=>{if(!e)return;let[m,p=""]=cl(e),b=new URL(`https://stream.${t}/${m}.m3u8${p}`);return u||b.searchParams.has("token")?(b.searchParams.forEach((g,E)=>{E!="token"&&b.searchParams.delete(E)}),u&&b.searchParams.set("token",u)):(i&&b.searchParams.set("max_resolution",i),a&&(b.searchParams.set("min_resolution",a),i&&+i.slice(0,-1)<+a.slice(0,-1)&&console.error("minResolution must be <= maxResolution","minResolution",a,"maxResolution",i)),r&&b.searchParams.set("rendition_order",r),n&&b.searchParams.set("program_start_time",`${n}`),s&&b.searchParams.set("program_end_time",`${s}`),o&&b.searchParams.set("asset_start_time",`${o}`),l&&b.searchParams.set("asset_end_time",`${l}`),Object.entries(c).forEach(([g,E])=>{E!=null&&b.searchParams.set(g,E)})),b.toString()},Fn=e=>{if(!e)return;let[t]=e.split("?");return t||void 0},Vc=e=>{if(!e||!e.startsWith("https://stream."))return;let[t]=new URL(e).pathname.slice(1).split(".m3u8");return t||void 0},J0=e=>{var t,i,a;return(t=e==null?void 0:e.metadata)!=null&&t.video_id?e.metadata.video_id:Qc(e)&&(a=(i=Fn(e.playbackId))!=null?i:Vc(e.src))!=null?a:e.src},Fc=e=>{var t;return(t=De.get(e))==null?void 0:t.error},yl=e=>{var t,i;return(i=(t=De.get(e))==null?void 0:t.streamType)!=null?i:ie.UNKNOWN},eb=e=>{var t,i;return(i=(t=De.get(e))==null?void 0:t.targetLiveWindow)!=null?i:Number.NaN},Tl=e=>{var t,i;return(i=(t=De.get(e))==null?void 0:t.seekable)!=null?i:e.seekable},tb=e=>{var t;let i=(t=De.get(e))==null?void 0:t.liveEdgeStartOffset;if(typeof i!="number")return Number.NaN;let a=Tl(e);return a.length?a.end(a.length-1)-i:Number.NaN},Al=.034,ib=(e,t,i=Al)=>Math.abs(e-t)<=i,qc=(e,t,i=Al)=>e>t||ib(e,t,i),ab=(e,t=Al)=>e.paused&&qc(e.currentTime,e.duration,t),Kc=(e,t)=>{var i,a,r;if(!t||!e.buffered.length)return;if(e.readyState>2)return!1;let n=t.currentLevel>=0?(a=(i=t.levels)==null?void 0:i[t.currentLevel])==null?void 0:a.details:(r=t.levels.find(c=>!!c.details))==null?void 0:r.details;if(!n||n.live)return;let{fragments:s}=n;if(!(s!=null&&s.length))return;if(e.currentTime<e.duration-(n.targetduration+.5))return!1;let o=s[s.length-1];if(e.currentTime<=o.start)return!1;let l=o.start+o.duration/2,d=e.buffered.start(e.buffered.length-1),u=e.buffered.end(e.buffered.length-1);return l>d&&l<u},$c=(e,t)=>e.ended||e.loop?e.ended:!!(t&&Kc(e,t))||ab(e),rb=(e,t,i)=>{Yc(t,i);let{metadata:a={}}=e,{view_session_id:r=X0()}=a,n=J0(e);a.view_session_id=r,a.video_id=n,e.metadata=a,e.drmTypeCb=d=>{var u;(u=t.mux)==null||u.emit("hb",{view_drm_type:d})},De.set(t,{});let s=nb(e,t),o=U0(e,t,s);cb(e,t,s),hb(e,t,s),B0(t),W0(t);let l=P0(e,t,s);return{engine:s,setAutoplay:l,setPreload:o}},Yc=(e,t)=>{let i=t==null?void 0:t.engine;i&&(i.detachMedia(),i.destroy()),e!=null&&e.mux&&!e.mux.deleted&&(e.mux.destroy(),delete e.mux),e&&(e.removeAttribute("src"),e.load(),e.removeEventListener("error",zc),e.removeEventListener("error",kl),e.removeEventListener("durationchange",Zc),De.delete(e),e.dispatchEvent(new Event("teardown")))};function Gc(e,t){var i;let a=Wn(e);if(a!==Qt.M3U8)return!0;let r=!a||(i=t.canPlayType(a))==null||i,{preferPlayback:n}=e,s=n===At.MSE,o=n===At.NATIVE;return r&&(o||!(Hc&&(s||z0)))}var nb=(e,t)=>{let{debug:i,streamType:a,startTime:r=-1,metadata:n,preferCmcd:s,_hlsConfig:o={}}=e,l=Wn(e)===Qt.M3U8,d=Gc(e,t);if(l&&!d&&Hc){let u=sb(a),c=ob(e);return new G({debug:i,startPosition:r,cmcd:s!==Pn.NONE?{useHeaders:s===Pn.HEADER,sessionId:n==null?void 0:n.view_session_id,contentId:n==null?void 0:n.video_id}:void 0,xhrSetup:(m,p)=>{var b,g;if(s&&s!==Pn.QUERY)return;let E=new URL(p);if(!E.searchParams.has("CMCD"))return;let v=((g=(b=E.searchParams.get("CMCD"))==null?void 0:b.split(","))!=null?g:[]).filter(T=>T.startsWith("sid")||T.startsWith("cid")).join(",");E.searchParams.set("CMCD",v),m.open("GET",E)},capLevelController:Oc,backBufferLength:30,renderTextTracksNatively:!1,liveDurationInfinity:!0,capLevelToPlayerSize:!0,capLevelOnFPSDrop:!0,...u,...c,...o})}},sb=e=>e===ie.LIVE?{backBufferLength:8}:{},ob=e=>{let{tokens:{drm:t}={},playbackId:i,drmTypeCb:a}=e,r=Fn(i);return t&&r?{emeEnabled:!0,drmSystems:{"com.apple.fps":{licenseUrl:qn(e,"fairplay"),serverCertificateUrl:jc(e,"fairplay")},"com.widevine.alpha":{licenseUrl:qn(e,"widevine")},"com.microsoft.playready":{licenseUrl:qn(e,"playready")}},requestMediaKeySystemAccessFunc:(n,s)=>(n==="com.widevine.alpha"&&(s=[...s.map(o=>{var l;let d=(l=o.videoCapabilities)==null?void 0:l.map(u=>({...u,robustness:"HW_SECURE_ALL"}));return{...o,videoCapabilities:d}}),...s]),navigator.requestMediaKeySystemAccess(n,s).then(o=>{let l=F0(n);return a==null||a(l),o}))}:{}},lb=async e=>{let t=await fetch(e);return t.status!==200?Promise.reject(t):await t.arrayBuffer()},db=async(e,t)=>{let i=await fetch(t,{method:"POST",headers:{"Content-type":"application/octet-stream"},body:e});return i.status!==200?Promise.reject(i):new Uint8Array(await i.arrayBuffer())},ub=(e,t)=>{Te(t,"encrypted",async i=>{try{let a=i.initDataType;if(a!=="skd")return void console.error(`Received unexpected initialization data type "${a}"`);if(!t.mediaKeys){let l=await navigator.requestMediaKeySystemAccess("com.apple.fps",[{initDataTypes:[a],videoCapabilities:[{contentType:"application/vnd.apple.mpegurl",robustness:""}],distinctiveIdentifier:"not-allowed",persistentState:"not-allowed",sessionTypes:["temporary"]}]).then(u=>{var c;return(c=e.drmTypeCb)==null||c.call(e,Vn.FAIRPLAY),u}).catch(()=>{let u=U("Cannot play DRM-protected content with current security configuration on this browser. Try playing in another browser."),c=new L(u,L.MEDIA_ERR_ENCRYPTED,!0);c.errorCategory=le.DRM,c.muxCode=H.ENCRYPTED_UNSUPPORTED_KEY_SYSTEM,kt(t,c)});if(!l)return;let d=await l.createMediaKeys();try{let u=await lb(jc(e,"fairplay")).catch(c=>{if(c instanceof Response){let m=Hn(c,le.DRM,e);return console.error("mediaError",m==null?void 0:m.message,m==null?void 0:m.context),m?Promise.reject(m):Promise.reject(Error("Unexpected error in app cert request"))}return Promise.reject(c)});await d.setServerCertificate(u).catch(()=>{let c=U("Your server certificate failed when attempting to set it. This may be an issue with a no longer valid certificate."),m=new L(c,L.MEDIA_ERR_ENCRYPTED,!0);return m.errorCategory=le.DRM,m.muxCode=H.ENCRYPTED_UPDATE_SERVER_CERT_FAILED,Promise.reject(m)})}catch(u){kt(t,u);return}await t.setMediaKeys(d)}let r=i.initData;if(r==null)return void console.error(`Could not start encrypted playback due to missing initData in ${i.type} event`);let n=t.mediaKeys.createSession();n.addEventListener("keystatuseschange",()=>{n.keyStatuses.forEach(l=>{let d;if(l==="internal-error"){let u=U("The DRM Content Decryption Module system had an internal failure. Try reloading the page, upading your browser, or playing in another browser.");(d=new L(u,L.MEDIA_ERR_ENCRYPTED,!0)).errorCategory=le.DRM,d.muxCode=H.ENCRYPTED_CDM_ERROR}else if(l==="output-restricted"||l==="output-downscaled"){let u=U("DRM playback is being attempted in an environment that is not sufficiently secure. User may see black screen.");(d=new L(u,L.MEDIA_ERR_ENCRYPTED,!1)).errorCategory=le.DRM,d.muxCode=H.ENCRYPTED_OUTPUT_RESTRICTED}d&&kt(t,d)})});let s=await Promise.all([n.generateRequest(a,r).catch(()=>{let l=U("Failed to generate a DRM license request. This may be an issue with the player or your protected content."),d=new L(l,L.MEDIA_ERR_ENCRYPTED,!0);d.errorCategory=le.DRM,d.muxCode=H.ENCRYPTED_GENERATE_REQUEST_FAILED,kt(t,d)}),new Promise(l=>{n.addEventListener("message",d=>{l(d.message)},{once:!0})})]).then(([,l])=>l),o=await db(s,qn(e,"fairplay")).catch(l=>{if(l instanceof Response){let d=Hn(l,le.DRM,e);return console.error("mediaError",d==null?void 0:d.message,d==null?void 0:d.context),d?Promise.reject(d):Promise.reject(Error("Unexpected error in license key request"))}return Promise.reject(l)});await n.update(o).catch(()=>{let l=U("Failed to update DRM license. This may be an issue with the player or your protected content."),d=new L(l,L.MEDIA_ERR_ENCRYPTED,!0);return d.errorCategory=le.DRM,d.muxCode=H.ENCRYPTED_UPDATE_LICENSE_FAILED,Promise.reject(d)})}catch(a){kt(t,a);return}})},qn=({playbackId:e,tokens:{drm:t}={},customDomain:i=li},a)=>{let r=Fn(e);return`https://license.${i.toLocaleLowerCase().endsWith(li)?i:li}/license/${a}/${r}?token=${t}`},jc=({playbackId:e,tokens:{drm:t}={},customDomain:i=li},a)=>{let r=Fn(e);return`https://license.${i.toLocaleLowerCase().endsWith(li)?i:li}/appcert/${a}/${r}?token=${t}`},Qc=({playbackId:e,src:t,customDomain:i})=>{if(e)return!0;if(typeof t!="string")return!1;let a=new URL(t,window==null?void 0:window.location.href).hostname.toLocaleLowerCase();return a.includes(li)||!!i&&a.includes(i.toLocaleLowerCase())},cb=(e,t,i)=>{var a;let{envKey:r,disableTracking:n}=e,s=Qc(e);if(!n&&(r||s)){let{playerInitTime:o,playerSoftwareName:l,playerSoftwareVersion:d,beaconCollectionDomain:u,debug:c,disableCookies:m}=e,p={...e.metadata,video_title:((a=e==null?void 0:e.metadata)==null?void 0:a.video_title)||void 0};Tt.monitor(t,{debug:c,beaconCollectionDomain:u,hlsjs:i,Hls:i?G:void 0,automaticErrorTracking:!1,errorTranslator:b=>typeof b.player_error_code!="string"&&(typeof e.errorTranslator=="function"?e.errorTranslator(b):b),disableCookies:m,data:{...r?{env_key:r}:{},player_software_name:l,player_software:l,player_software_version:d,player_init_time:o,...p}})}},hb=(e,t,i)=>{var a,r;let n=Gc(e,t),{src:s}=e,o=()=>{t.ended||!$c(t,i)||(Kc(t,i)?t.currentTime=t.buffered.end(t.buffered.length-1):t.dispatchEvent(new Event("ended")))},l,d,u=()=>{let c=Tl(t),m,p;c.length>0&&(m=c.start(0),p=c.end(0)),(d!==p||l!==m)&&t.dispatchEvent(new CustomEvent("seekablechange",{composed:!0})),l=m,d=p};if(Te(t,"durationchange",u),t&&n){let c=Wn(e);if(typeof s=="string"){let m=()=>{if(yl(t)!==ie.LIVE||Number.isFinite(t.duration))return;let b=setInterval(u,1e3);t.addEventListener("teardown",()=>{clearInterval(b)},{once:!0}),Te(t,"durationchange",()=>{Number.isFinite(t.duration)&&clearInterval(b)})},p=async()=>Y0(s,t,c).then(m).catch(b=>{if(b instanceof Response){let g=Hn(b,le.VIDEO,e);if(g)return void kt(t,g)}});if(t.preload==="none"){let b=()=>{p(),t.removeEventListener("loadedmetadata",g)},g=()=>{p(),t.removeEventListener("play",b)};Te(t,"play",b,{once:!0}),Te(t,"loadedmetadata",g,{once:!0})}else p();(a=e.tokens)!=null&&a.drm?ub(e,t):Te(t,"encrypted",()=>{let b=new L(U("Attempting to play DRM-protected content without providing a DRM token."),L.MEDIA_ERR_ENCRYPTED,!0);b.errorCategory=le.DRM,b.muxCode=H.ENCRYPTED_MISSING_TOKEN,kt(t,b)},{once:!0}),t.setAttribute("src",s),e.startTime&&(((r=De.get(t))!=null?r:{}).startTime=e.startTime,t.addEventListener("durationchange",Zc,{once:!0}))}else t.removeAttribute("src");t.addEventListener("error",zc),t.addEventListener("error",kl),t.addEventListener("emptied",()=>{t.querySelectorAll("track[data-removeondestroy]").forEach(m=>{m.remove()})},{once:!0}),Te(t,"pause",o),Te(t,"seeked",o),Te(t,"play",()=>{t.ended||qc(t.currentTime,t.duration)&&(t.currentTime=t.seekable.length?t.seekable.start(0):0)})}else i&&s?(i.once(G.Events.LEVEL_LOADED,(c,m)=>{j0(m.details,t,i),u(),yl(t)!==ie.LIVE||Number.isFinite(t.duration)||(i.on(G.Events.LEVEL_UPDATED,u),Te(t,"durationchange",()=>{Number.isFinite(t.duration)&&i.off(G.Events.LEVELS_UPDATED,u)}))}),i.on(G.Events.ERROR,(c,m)=>{kt(t,mb(m,e))}),t.addEventListener("error",kl),Te(t,"waiting",o),(function(c,m){var p;if(!("videoTracks"in c))return;let b=new WeakMap;m.on(G.Events.MANIFEST_PARSED,function(A,k){T();let R=c.addVideoTrack("main");for(let[w,I]of(R.selected=!0,k.levels.entries())){let C=R.addRendition(I.url[0],I.width,I.height,I.videoCodec,I.bitrate);b.set(I,`${w}`),C.id=`${w}`}}),m.on(G.Events.AUDIO_TRACKS_UPDATED,function(A,k){for(let R of(v(),k.audioTracks)){let w=R.default?"main":"alternative",I=c.addAudioTrack(w,R.name,R.lang);I.id=`${R.id}`,R.default&&(I.enabled=!0)}}),c.audioTracks.addEventListener("change",()=>{var A;let k=+((A=[...c.audioTracks].find(w=>w.enabled))==null?void 0:A.id),R=m.audioTracks.map(w=>w.id);k!=m.audioTrack&&R.includes(k)&&(m.audioTrack=k)}),m.on(G.Events.LEVELS_UPDATED,function(A,k){var R;let w=c.videoTracks[(R=c.videoTracks.selectedIndex)!=null?R:0];if(!w)return;let I=k.levels.map(C=>b.get(C));for(let C of c.videoRenditions)C.id&&!I.includes(C.id)&&w.removeRendition(C)});let g=A=>{let k=c.currentTime,R=!1,w=(I,C)=>{R||(R=!Number.isFinite(C.endOffset))};m.on(G.Events.BUFFER_FLUSHING,w),m.nextLevel=A,m.off(G.Events.BUFFER_FLUSHING,w),R||m.trigger(G.Events.BUFFER_FLUSHING,{startOffset:k+10,endOffset:1/0,type:"video"})};(p=c.videoRenditions)==null||p.addEventListener("change",A=>{let k=A.target.selectedIndex;k!=m.nextLevel&&g(k)});let E=()=>{for(let A of c.videoTracks)c.removeVideoTrack(A)},v=()=>{for(let A of c.audioTracks)c.removeAudioTrack(A)},T=()=>{E(),v()};m.once(G.Events.DESTROYING,T)})(e,i),(function(c,m){m.on(G.Events.NON_NATIVE_TEXT_TRACKS_FOUND,(g,{tracks:E})=>{E.forEach(v=>{var T,A;let k=(T=v.subtitleTrack)!=null?T:v.closedCaptions,R=m.subtitleTracks.findIndex(({lang:I,name:C,type:x})=>I==(k==null?void 0:k.lang)&&C===v.label&&x.toLowerCase()===v.kind),w=((A=v._id)!=null?A:v.default)?"default":`${v.kind}${R}`;pl(c,v.kind,v.label,k==null?void 0:k.lang,w,v.default)})});let p=()=>{if(!m.subtitleTracks.length)return;let g=Array.from(c.textTracks).find(T=>T.id&&T.mode==="showing"&&["subtitles","captions"].includes(T.kind));if(!g)return;let E=m.subtitleTracks[m.subtitleTrack],v=E?E.default?"default":`${m.subtitleTracks[m.subtitleTrack].type.toLowerCase()}${m.subtitleTrack}`:void 0;if(m.subtitleTrack<0||(g==null?void 0:g.id)!==v){let T=m.subtitleTracks.findIndex(({lang:A,name:k,type:R,default:w})=>g.id==="default"&&w||A==g.language&&k===g.label&&R.toLowerCase()===g.kind);m.subtitleTrack=T}(g==null?void 0:g.id)===v&&g.cues&&Array.from(g.cues).forEach(T=>{g.addCue(T)})};c.textTracks.addEventListener("change",p),m.on(G.Events.CUES_PARSED,(g,{track:E,cues:v})=>{let T=c.textTracks.getTrackById(E);if(!T)return;let A=T.mode==="disabled";A&&(T.mode="hidden"),v.forEach(k=>{var R;(R=T.cues)!=null&&R.getCueById(k.id)||T.addCue(k)}),A&&(T.mode="disabled")}),m.once(G.Events.DESTROYING,()=>{c.textTracks.removeEventListener("change",p),c.querySelectorAll("track[data-removeondestroy]").forEach(g=>{g.remove()})});let b=()=>{Array.from(c.textTracks).forEach(g=>{var E,v;if(!["subtitles","caption"].includes(g.kind)&&(g.label==="thumbnails"||g.kind==="chapters")){if(!((E=g.cues)!=null&&E.length)){let T="track";g.kind&&(T+=`[kind="${g.kind}"]`),g.label&&(T+=`[label="${g.label}"]`);let A=c.querySelector(T),k=(v=A==null?void 0:A.getAttribute("src"))!=null?v:"";A==null||A.removeAttribute("src"),setTimeout(()=>{A==null||A.setAttribute("src",k)},0)}g.mode!=="hidden"&&(g.mode="hidden")}})};m.once(G.Events.MANIFEST_LOADED,b),m.once(G.Events.MEDIA_ATTACHED,b)})(t,i),i.attachMedia(t)):console.error("It looks like the video you're trying to play will not work on this system! If possible, try upgrading to the newest versions of your browser or software.")};function Zc(e){var t;let i=e.target,a=(t=De.get(i))==null?void 0:t.startTime;if(a&&(function(r,n,s){n&&s>n&&(s=n);for(let o=0;o<r.length;o++)if(r.start(o)<=s&&r.end(o)>=s)return!0;return!1})(i.seekable,i.duration,a)){let r=i.preload==="auto";r&&(i.preload="none"),i.currentTime=a,r&&(i.preload="auto")}}async function zc(e){if(!e.isTrusted)return;e.stopImmediatePropagation();let t=e.target;if(!(t!=null&&t.error))return;let{message:i,code:a}=t.error,r=new L(i,a);if(t.src&&a===L.MEDIA_ERR_SRC_NOT_SUPPORTED&&t.readyState===HTMLMediaElement.HAVE_NOTHING)return void setTimeout(()=>{var n;let s=(n=Fc(t))!=null?n:t.error;(s==null?void 0:s.code)===L.MEDIA_ERR_SRC_NOT_SUPPORTED&&kt(t,r)},500);if(t.src&&(a!==L.MEDIA_ERR_DECODE||a!==void 0))try{let{status:n}=await fetch(t.src);r.data={response:{code:n}}}catch{}kt(t,r)}function kt(e,t){var i;t.fatal&&(((i=De.get(e))!=null?i:{}).error=t,e.dispatchEvent(new CustomEvent("error",{detail:t})))}function kl(e){var t,i;if(!(e instanceof CustomEvent)||!(e.detail instanceof L))return;let a=e.target,r=e.detail;r&&r.fatal&&(((t=De.get(a))!=null?t:{}).error=r,(i=a.mux)==null||i.emit("error",{player_error_code:r.code,player_error_message:r.message,player_error_context:r.context}))}var mb=(e,t)=>{var i,a,r;console.error("getErrorFromHlsErrorData()",e);let n={[G.ErrorTypes.NETWORK_ERROR]:L.MEDIA_ERR_NETWORK,[G.ErrorTypes.MEDIA_ERROR]:L.MEDIA_ERR_DECODE,[G.ErrorTypes.KEY_SYSTEM_ERROR]:L.MEDIA_ERR_ENCRYPTED},s,o=(l=>[G.ErrorDetails.KEY_SYSTEM_LICENSE_REQUEST_FAILED,G.ErrorDetails.KEY_SYSTEM_SERVER_CERTIFICATE_REQUEST_FAILED].includes(l.details)?L.MEDIA_ERR_NETWORK:n[l.type])(e);if(o===L.MEDIA_ERR_NETWORK&&e.response){let l=(i=(d=>d.type===G.ErrorTypes.KEY_SYSTEM_ERROR?le.DRM:d.type===G.ErrorTypes.NETWORK_ERROR?le.VIDEO:void 0)(e))!=null?i:le.VIDEO;s=(a=Hn(e.response,l,t,e.fatal))!=null?a:new L("",o,e.fatal)}else o===L.MEDIA_ERR_ENCRYPTED?e.details===G.ErrorDetails.KEY_SYSTEM_NO_CONFIGURED_LICENSE?((s=new L(U("Attempting to play DRM-protected content without providing a DRM token."),L.MEDIA_ERR_ENCRYPTED,e.fatal)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_MISSING_TOKEN):e.details===G.ErrorDetails.KEY_SYSTEM_NO_ACCESS?((s=new L(U("Cannot play DRM-protected content with current security configuration on this browser. Try playing in another browser."),L.MEDIA_ERR_ENCRYPTED,e.fatal)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_UNSUPPORTED_KEY_SYSTEM):e.details===G.ErrorDetails.KEY_SYSTEM_NO_SESSION?((s=new L(U("Failed to generate a DRM license request. This may be an issue with the player or your protected content."),L.MEDIA_ERR_ENCRYPTED,!0)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_GENERATE_REQUEST_FAILED):e.details===G.ErrorDetails.KEY_SYSTEM_SESSION_UPDATE_FAILED?((s=new L(U("Failed to update DRM license. This may be an issue with the player or your protected content."),L.MEDIA_ERR_ENCRYPTED,e.fatal)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_UPDATE_LICENSE_FAILED):e.details===G.ErrorDetails.KEY_SYSTEM_SERVER_CERTIFICATE_UPDATE_FAILED?((s=new L(U("Your server certificate failed when attempting to set it. This may be an issue with a no longer valid certificate."),L.MEDIA_ERR_ENCRYPTED,e.fatal)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_UPDATE_SERVER_CERT_FAILED):e.details===G.ErrorDetails.KEY_SYSTEM_STATUS_INTERNAL_ERROR?((s=new L(U("The DRM Content Decryption Module system had an internal failure. Try reloading the page, upading your browser, or playing in another browser."),L.MEDIA_ERR_ENCRYPTED,e.fatal)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_CDM_ERROR):e.details===G.ErrorDetails.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED?((s=new L(U("DRM playback is being attempted in an environment that is not sufficiently secure. User may see black screen."),L.MEDIA_ERR_ENCRYPTED,!1)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_OUTPUT_RESTRICTED):((s=new L(e.error.message,L.MEDIA_ERR_ENCRYPTED,e.fatal)).errorCategory=le.DRM,s.muxCode=H.ENCRYPTED_ERROR):s=new L("",o,e.fatal);return s.context||(s.context=`${e.url?`url: ${e.url}
`:""}${e.response&&(e.response.code||e.response.text)?`response: ${e.response.code}, ${e.response.text}
`:""}${e.reason?`failure reason: ${e.reason}
`:""}${e.level?`level: ${e.level}
`:""}${e.parent?`parent stream controller: ${e.parent}
`:""}${e.buffer?`buffer length: ${e.buffer}
`:""}${e.error?`error: ${e.error}
`:""}${e.event?`event: ${e.event}
`:""}${e.err?`error message: ${(r=e.err)==null?void 0:r.message}
`:""}`),s.data=e,s};let N={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},z={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},Xc={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_WIDTH:"mediaWidth"},Jc=Object.entries(Xc),h=Jc.reduce((e,[t,i])=>(e[t]=i.toLowerCase(),e),{}),Zt=Jc.reduce((e,[t,i])=>(e[t]=i.toLowerCase(),e),{USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"});Object.entries(Zt).reduce((e,[t,i])=>{let a=h[t];return a&&(e[i]=a),e},{userinactivechange:"userinactive"});let pb=Object.entries(h).reduce((e,[t,i])=>{let a=Zt[t];return a&&(e[i]=a),e},{userinactive:"userinactivechange"}),wt={SUBTITLES:"subtitles",CAPTIONS:"captions",CHAPTERS:"chapters",METADATA:"metadata"},ba={DISABLED:"disabled",SHOWING:"showing"},eh={MOUSE:"mouse",TOUCH:"touch"},it={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},zt={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},vb={FULLSCREEN:"fullscreen"};function Eb(e){if(e){let{id:t,width:i,height:a}=e;return[t,i,a].filter(r=>r!=null).join(":")}}function bb(e){if(e){let[t,i,a]=e.split(":");return{id:t,width:+i,height:+a}}}function gb(e){if(e){let{id:t,kind:i,language:a,label:r}=e;return[t,i,a,r].filter(n=>n!=null).join(":")}}function fb(e){if(e){let[t,i,a,r]=e.split(":");return{id:t,kind:i,language:a,label:r}}}function wl(e){return typeof e=="number"&&!Number.isNaN(e)&&Number.isFinite(e)}function th(e){return typeof e=="string"&&!isNaN(e)&&!isNaN(parseFloat(e))}let ih=e=>new Promise(t=>setTimeout(t,e)),ah=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],_b=(e,t)=>{let i=e===1?ah[t].singular:ah[t].plural;return`${e} ${i}`},Tr=e=>{if(!wl(e))return"";let t=Math.abs(e),i=t!==e,a=new Date(0,0,0,0,0,t,0);return`${[a.getHours(),a.getMinutes(),a.getSeconds()].map((n,s)=>n&&_b(n,s)).filter(n=>n).join(", ")}${i?" remaining":""}`};function Di(e,t){let i=!1;e<0&&(i=!0,e=0-e);let a=Math.floor((e=e<0?0:e)%60),r=Math.floor(e/60%60),n=Math.floor(e/3600),s=Math.floor(t/60%60),o=Math.floor(t/3600);return(isNaN(e)||e===1/0)&&(n=r=a="0"),r=(((n=n>0||o>0?n+":":"")||s>=10)&&r<10?"0"+r:r)+":",(i?"-":"")+n+r+(a=a<10?"0"+a:a)}Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});let rh={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute",live:"live","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it."},yb={en:rh},nh=((Vm=(Hm=globalThis.navigator)==null?void 0:Hm.language)==null?void 0:Vm.split("-")[0])||"en",Tb=e=>{nh=e},P=(e,t={})=>{var i;return(((i=yb[nh])==null?void 0:i[e])||rh[e]).replace(/\{(\w+)\}/g,(a,r)=>t[r]!==void 0?String(t[r]):`{${r}}`)};class sh{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class oh extends sh{}class lh extends oh{constructor(){super(...arguments),this.role=null}}class Ab{observe(){}unobserve(){}disconnect(){}}let dh={createElement:function(){return new Ar.HTMLElement},createElementNS:function(){return new Ar.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent:e=>!1},Ar={ResizeObserver:Ab,document:dh,Node:oh,Element:lh,HTMLElement:class extends lh{constructor(){super(...arguments),this.innerHTML=""}get content(){return new Ar.DocumentFragment}},DocumentFragment:class extends sh{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem:e=>null,setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia:e=>({matches:!1,media:e})},uh=typeof window=="undefined"||window.customElements===void 0,ch=Object.keys(Ar).every(e=>e in globalThis),_=uh&&!ch?Ar:globalThis,W=uh&&!ch?dh:globalThis.document,hh=new WeakMap,Sl=e=>{let t=hh.get(e);return t||hh.set(e,t=new Set),t},mh=new _.ResizeObserver(e=>{for(let t of e)for(let i of Sl(t.target))i(t)});function ga(e,t){Sl(e).add(t),mh.observe(e)}function fa(e,t){let i=Sl(e);i.delete(t),i.size||mh.unobserve(e)}function at(e){var t;return(t=Il(e))!=null?t:_a(e,"media-controller")}function Il(e){var t;let{MEDIA_CONTROLLER:i}=z,a=e.getAttribute(i);if(a)return(t=Kn(e))==null?void 0:t.getElementById(a)}let ph=(e,t,i=".value")=>{let a=e.querySelector(i);a&&(a.textContent=t)},kb=(e,t)=>{let i=`slot[name="${t}"]`,a=e.shadowRoot.querySelector(i);return a?a.children:[]},vh=(e,t)=>kb(e,t)[0],Xt=(e,t)=>!!e&&!!t&&(e!=null&&!!e.contains(t)||Xt(e,t.getRootNode().host)),_a=(e,t)=>e?e.closest(t)||_a(e.getRootNode().host,t):null;function Rl(e=document){var t;let i=e==null?void 0:e.activeElement;return i?(t=Rl(i.shadowRoot))!=null?t:i:null}function Kn(e){var t;let i=(t=e==null?void 0:e.getRootNode)==null?void 0:t.call(e);return i instanceof ShadowRoot||i instanceof Document?i:null}function Eh(e,{depth:t=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let r=e;for(;r&&t>0;){let n=getComputedStyle(r);if(i&&n.opacity==="0"||a&&n.visibility==="hidden"||n.display==="none")return!1;r=r.parentElement,t--}return!0}function Ae(e,t){return(function(a,r){var n,s;let o;for(o of(n=a.querySelectorAll("style:not([media])"))!=null?n:[]){let l;try{l=(s=o.sheet)==null?void 0:s.cssRules}catch{continue}for(let d of l!=null?l:[])if(r(d.selectorText))return d}})(e,a=>a===t)||bh(e,t)}function bh(e,t){var i,a;let r=(i=e.querySelectorAll("style:not([media])"))!=null?i:[],n=r==null?void 0:r[r.length-1];return n!=null&&n.sheet?(n==null||n.sheet.insertRule(`${t}{}`,n.sheet.cssRules.length),(a=n.sheet.cssRules)==null?void 0:a[n.sheet.cssRules.length-1]):(console.warn("Media Chrome: No style sheet found on style tag of",e),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}})}function de(e,t,i=Number.NaN){let a=e.getAttribute(t);return a!=null?+a:i}function ve(e,t,i){let a=+i;if(i==null||Number.isNaN(a)){e.hasAttribute(t)&&e.removeAttribute(t);return}de(e,t,void 0)!==a&&e.setAttribute(t,`${a}`)}function Q(e,t){return e.hasAttribute(t)}function Z(e,t,i){if(i==null){e.hasAttribute(t)&&e.removeAttribute(t);return}Q(e,t)!=i&&e.toggleAttribute(t,i)}function ue(e,t,i=null){var a;return(a=e.getAttribute(t))!=null?a:i}function ce(e,t,i){if(i==null){e.hasAttribute(t)&&e.removeAttribute(t);return}let a=`${i}`;ue(e,t,void 0)!==a&&e.setAttribute(t,a)}var gh=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},di=(e,t,i)=>(gh(e,t,"read from private field"),i?i.call(e):t.get(e)),wb=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},$n=(e,t,i,a)=>(gh(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let fh=W.createElement("template");fh.innerHTML=`
<style>
  :host {
    display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
    box-sizing: border-box;
  }
</style>
`;class Sb extends _.HTMLElement{constructor(t={}){if(super(),wb(this,qe,void 0),!this.shadowRoot){let i=this.attachShadow({mode:"open"}),a=fh.content.cloneNode(!0);this.nativeEl=a;let r=t.slotTemplate;r||((r=W.createElement("template")).innerHTML=`<slot>${t.defaultContent||""}</slot>`),this.nativeEl.appendChild(r.content.cloneNode(!0)),i.appendChild(a)}}static get observedAttributes(){return[z.MEDIA_CONTROLLER,h.MEDIA_PAUSED]}attributeChangedCallback(t,i,a){var r,n,s,o,l;t===z.MEDIA_CONTROLLER&&(i&&((n=(r=di(this,qe))==null?void 0:r.unassociateElement)==null||n.call(r,this),$n(this,qe,null)),a&&this.isConnected&&($n(this,qe,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=di(this,qe))==null?void 0:o.associateElement)==null||l.call(o,this)))}connectedCallback(){var t,i,a,r;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),$n(this,qe,(function(n){var s;let o=n.getAttribute(z.MEDIA_CONTROLLER);return o?(s=n.getRootNode())==null?void 0:s.getElementById(o):_a(n,"media-controller")})(this)),this.getAttribute(z.MEDIA_CONTROLLER)&&((i=(t=di(this,qe))==null?void 0:t.associateElement)==null||i.call(t,this)),(a=di(this,qe))==null||a.addEventListener("pointerdown",this),(r=di(this,qe))==null||r.addEventListener("click",this)}disconnectedCallback(){var t,i,a,r;this.getAttribute(z.MEDIA_CONTROLLER)&&((i=(t=di(this,qe))==null?void 0:t.unassociateElement)==null||i.call(t,this)),(a=di(this,qe))==null||a.removeEventListener("pointerdown",this),(r=di(this,qe))==null||r.removeEventListener("click",this),$n(this,qe,null)}handleEvent(t){var i;let a=(i=t.composedPath())==null?void 0:i[0];if(["video","media-controller"].includes(a==null?void 0:a.localName)){if(t.type==="pointerdown")this._pointerType=t.pointerType;else if(t.type==="click"){let{clientX:r,clientY:n}=t,{left:s,top:o,width:l,height:d}=this.getBoundingClientRect(),u=r-s,c=n-o;if(u<0||c<0||u>l||c>d||l===0&&d===0)return;let{pointerType:m=this._pointerType}=t;if(this._pointerType=void 0,m===eh.TOUCH)return void this.handleTap(t);if(m===eh.MOUSE)return void this.handleMouseClick(t)}}}get mediaPaused(){return Q(this,h.MEDIA_PAUSED)}set mediaPaused(t){Z(this,h.MEDIA_PAUSED,t)}handleTap(t){}handleMouseClick(t){let i=this.mediaPaused?N.MEDIA_PLAY_REQUEST:N.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new _.CustomEvent(i,{composed:!0,bubbles:!0}))}}qe=new WeakMap,_.customElements.get("media-gesture-receiver")||_.customElements.define("media-gesture-receiver",Sb);var Cl=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},je=(e,t,i)=>(Cl(e,t,"read from private field"),i?i.call(e):t.get(e)),Qe=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Li=(e,t,i,a)=>(Cl(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),rt=(e,t,i)=>(Cl(e,t,"access private method"),i);let V={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"},_h=W.createElement("template");_h.innerHTML=`
  <style>
    
    :host([${h.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
      outline: none;
    }

    :host {
      box-sizing: border-box;
      position: relative;
      display: inline-block;
      line-height: 0;
      background-color: var(--media-background-color, #000);
    }

    :host(:not([${V.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
      display: flex;
      flex-flow: column nowrap;
      align-items: start;
      pointer-events: none;
      background: none;
    }

    slot[name=media] {
      display: var(--media-slot-display, contents);
    }

    
    :host([${V.AUDIO}]) slot[name=media] {
      display: var(--media-slot-display, none);
    }

    
    :host([${V.AUDIO}]) [part~=layer][part~=gesture-layer] {
      height: 0;
      display: block;
    }

    
    :host(:not([${V.AUDIO}])[${V.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
    :host(:not([${V.AUDIO}])[${V.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
      display: none;
    }

    
    ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
      pointer-events: auto;
    }

    :host(:not([${V.AUDIO}])) *[part~=layer][part~=centered-layer] {
      align-items: center;
      justify-content: center;
    }

    :host(:not([${V.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
    :host(:not([${V.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
      align-self: stretch;
      flex-grow: 1;
    }

    slot[name=middle-chrome] {
      display: inline;
      flex-grow: 1;
      pointer-events: none;
      background: none;
    }

    
    ::slotted([slot=media]),
    ::slotted([slot=poster]) {
      width: 100%;
      height: 100%;
    }

    
    :host(:not([${V.AUDIO}])) .spacer {
      flex-grow: 1;
    }

    
    :host(:-webkit-full-screen) {
      
      width: 100% !important;
      height: 100% !important;
    }

    
    ::slotted(:not([slot=media]):not([slot=poster]):not([${V.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
      opacity: 1;
      transition: var(--media-control-transition-in, opacity 0.25s);
    }

    
    :host([${V.USER_INACTIVE}]:not([${h.MEDIA_PAUSED}]):not([${h.MEDIA_IS_AIRPLAYING}]):not([${h.MEDIA_IS_CASTING}]):not([${V.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${V.NO_AUTOHIDE}]):not([role=dialog])) {
      opacity: 0;
      transition: var(--media-control-transition-out, opacity 1s);
    }

    :host([${V.USER_INACTIVE}]:not([${V.NO_AUTOHIDE}]):not([${h.MEDIA_PAUSED}]):not([${h.MEDIA_IS_CASTING}]):not([${V.AUDIO}])) ::slotted([slot=media]) {
      cursor: none;
    }

    :host([${V.USER_INACTIVE}][${V.AUTOHIDE_OVER_CONTROLS}]:not([${V.NO_AUTOHIDE}]):not([${h.MEDIA_PAUSED}]):not([${h.MEDIA_IS_CASTING}]):not([${V.AUDIO}])) * {
     --media-cursor: none;
     cursor: none;
    }


    ::slotted(media-control-bar)  {
      align-self: stretch;
    }

    
    :host(:not([${V.AUDIO}])[${h.MEDIA_HAS_PLAYED}]) slot[name=poster] {
      display: none;
    }

    ::slotted([role=dialog]) {
      width: 100%;
      height: 100%;
      align-self: center;
    }

    ::slotted([role=menu]) {
      align-self: end;
    }
  </style>

  <slot name="media" part="layer media-layer"></slot>
  <slot name="poster" part="layer poster-layer"></slot>
  <slot name="gestures-chrome" part="layer gesture-layer">
    <media-gesture-receiver slot="gestures-chrome"></media-gesture-receiver>
  </slot>
  <span part="layer vertical-layer">
    <slot name="top-chrome" part="top chrome"></slot>
    <slot name="middle-chrome" part="middle chrome"></slot>
    <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
    
    <slot part="bottom chrome"></slot>
  </span>
  <slot name="dialog" part="layer dialog-layer"></slot>
`;let Ib=Object.values(h);function yh(e,t){var i,a,r;if(!e.isConnected)return;let n=Object.fromEntries(((i=e.getAttribute(V.BREAKPOINTS))!=null?i:"sm:384 md:576 lg:768 xl:960").split(/\s+/).map(l=>l.split(":"))),s=(a=n,r=t,Object.keys(a).filter(l=>r>=parseInt(a[l]))),o=!1;if(Object.keys(n).forEach(l=>{if(s.includes(l)){e.hasAttribute(`breakpoint${l}`)||(e.setAttribute(`breakpoint${l}`,""),o=!0);return}e.hasAttribute(`breakpoint${l}`)&&(e.removeAttribute(`breakpoint${l}`),o=!0)}),o){let l=new CustomEvent(Zt.BREAKPOINTS_CHANGE,{detail:s});e.dispatchEvent(l)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(Zt.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}class Th extends _.HTMLElement{constructor(){super(),Qe(this,$l),Qe(this,Yl),Qe(this,Gl),Qe(this,Ur),Qe(this,ps),Qe(this,Ia),Qe(this,us,0),Qe(this,wa,null),Qe(this,xr,null),Qe(this,Sa,void 0),this.breakpointsComputed=!1,Qe(this,cs,new MutationObserver(rt(this,$l,Fm).bind(this))),Qe(this,Pr,!1),Qe(this,hs,i=>{je(this,Pr)||(setTimeout(()=>{(function(a){yh(a.target,a.contentRect.width)})(i),Li(this,Pr,!1)},0),Li(this,Pr,!0))}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(_h.content.cloneNode(!0)));let t=this.querySelector(":scope > slot[slot=media]");t&&t.addEventListener("slotchange",()=>{if(!t.assignedElements({flatten:!0}).length){je(this,wa)&&this.mediaUnsetCallback(je(this,wa));return}this.handleMediaUpdated(this.media)})}static get observedAttributes(){return[V.AUTOHIDE,V.GESTURES_DISABLED].concat(Ib).filter(t=>![h.MEDIA_RENDITION_LIST,h.MEDIA_AUDIO_TRACK_LIST,h.MEDIA_CHAPTERS_CUES,h.MEDIA_WIDTH,h.MEDIA_HEIGHT,h.MEDIA_ERROR,h.MEDIA_ERROR_MESSAGE].includes(t))}attributeChangedCallback(t,i,a){t.toLowerCase()==V.AUTOHIDE&&(this.autohide=a)}get media(){let t=this.querySelector(":scope > [slot=media]");return(t==null?void 0:t.nodeName)=="SLOT"&&(t=t.assignedElements({flatten:!0})[0]),t}async handleMediaUpdated(t){t&&(Li(this,wa,t),t.localName.includes("-")&&await _.customElements.whenDefined(t.localName),this.mediaSetCallback(t))}connectedCallback(){var t;je(this,cs).observe(this,{childList:!0,subtree:!0}),ga(this,je(this,hs));let i=this.getAttribute(V.AUDIO)!=null?P("audio player"):P("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",i),this.handleMediaUpdated(this.media),this.setAttribute(V.USER_INACTIVE,""),yh(this,this.getBoundingClientRect().width),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(t=_.window)==null||t.addEventListener("mouseup",this)}disconnectedCallback(){var t;je(this,cs).disconnect(),fa(this,je(this,hs)),this.media&&this.mediaUnsetCallback(this.media),(t=_.window)==null||t.removeEventListener("mouseup",this)}mediaSetCallback(t){}mediaUnsetCallback(t){Li(this,wa,null)}handleEvent(t){switch(t.type){case"pointerdown":Li(this,us,t.timeStamp);break;case"pointermove":rt(this,Yl,qm).call(this,t);break;case"pointerup":rt(this,Gl,Km).call(this,t);break;case"mouseleave":rt(this,Ur,ms).call(this);break;case"mouseup":this.removeAttribute(V.KEYBOARD_CONTROL);break;case"keyup":rt(this,Ia,Br).call(this),this.setAttribute(V.KEYBOARD_CONTROL,"")}}set autohide(t){let i=Number(t);Li(this,Sa,isNaN(i)?0:i)}get autohide(){return(je(this,Sa)===void 0?2:je(this,Sa)).toString()}get breakpoints(){return ue(this,V.BREAKPOINTS)}set breakpoints(t){ce(this,V.BREAKPOINTS,t)}get audio(){return Q(this,V.AUDIO)}set audio(t){Z(this,V.AUDIO,t)}get gesturesDisabled(){return Q(this,V.GESTURES_DISABLED)}set gesturesDisabled(t){Z(this,V.GESTURES_DISABLED,t)}get keyboardControl(){return Q(this,V.KEYBOARD_CONTROL)}set keyboardControl(t){Z(this,V.KEYBOARD_CONTROL,t)}get noAutohide(){return Q(this,V.NO_AUTOHIDE)}set noAutohide(t){Z(this,V.NO_AUTOHIDE,t)}get autohideOverControls(){return Q(this,V.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(t){Z(this,V.AUTOHIDE_OVER_CONTROLS,t)}get userInteractive(){return Q(this,V.USER_INACTIVE)}set userInteractive(t){Z(this,V.USER_INACTIVE,t)}}us=new WeakMap,wa=new WeakMap,xr=new WeakMap,Sa=new WeakMap,cs=new WeakMap,$l=new WeakSet,Fm=function(e){let t=this.media;for(let i of e)if(i.type==="childList"){for(let a of i.removedNodes){if(a.slot!="media"||i.target!=this)continue;let r=i.previousSibling&&i.previousSibling.previousElementSibling;if(r&&t){let n=r.slot!=="media";for(;(r=r.previousSibling)!==null;)r.slot=="media"&&(n=!1);n&&this.mediaUnsetCallback(a)}else this.mediaUnsetCallback(a)}if(t)for(let a of i.addedNodes)a===t&&this.handleMediaUpdated(t)}},Pr=new WeakMap,hs=new WeakMap,Yl=new WeakSet,qm=function(e){if(e.pointerType!=="mouse"&&e.timeStamp-je(this,us)<250)return;rt(this,ps,jl).call(this),clearTimeout(je(this,xr));let t=this.hasAttribute(V.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&rt(this,Ia,Br).call(this)},Gl=new WeakSet,Km=function(e){if(e.pointerType==="touch"){let t=!this.hasAttribute(V.USER_INACTIVE);[this,this.media].includes(e.target)&&t?rt(this,Ur,ms).call(this):rt(this,Ia,Br).call(this)}else e.composedPath().some(t=>["media-play-button","media-fullscreen-button"].includes(t==null?void 0:t.localName))&&rt(this,Ia,Br).call(this)},Ur=new WeakSet,ms=function(){if(0>je(this,Sa)||this.hasAttribute(V.USER_INACTIVE))return;this.setAttribute(V.USER_INACTIVE,"");let e=new _.CustomEvent(Zt.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},ps=new WeakSet,jl=function(){if(!this.hasAttribute(V.USER_INACTIVE))return;this.removeAttribute(V.USER_INACTIVE);let e=new _.CustomEvent(Zt.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},Ia=new WeakSet,Br=function(){rt(this,ps,jl).call(this),clearTimeout(je(this,xr));let e=parseInt(this.autohide);e<0||Li(this,xr,setTimeout(()=>{rt(this,Ur,ms).call(this)},1e3*e))},_.customElements.get("media-container")||_.customElements.define("media-container",Th);var Ah=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Le=(e,t,i)=>(Ah(e,t,"read from private field"),i?i.call(e):t.get(e)),kr=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Yn=(e,t,i,a)=>(Ah(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class Gn{constructor(t,i,{defaultValue:a}={defaultValue:void 0}){kr(this,ti),kr(this,Ra,void 0),kr(this,Ca,void 0),kr(this,vs,void 0),kr(this,Pi,new Set),Yn(this,Ra,t),Yn(this,Ca,i),Yn(this,vs,new Set(a))}[Symbol.iterator](){return Le(this,ti,pi).values()}get length(){return Le(this,ti,pi).size}get value(){var t;return(t=[...Le(this,ti,pi)].join(" "))!=null?t:""}set value(t){var i;t!==this.value&&(Yn(this,Pi,new Set),this.add(...(i=t==null?void 0:t.split(" "))!=null?i:[]))}toString(){return this.value}item(t){return[...Le(this,ti,pi)][t]}values(){return Le(this,ti,pi).values()}forEach(t,i){Le(this,ti,pi).forEach(t,i)}add(...t){var i,a;t.forEach(r=>Le(this,Pi).add(r)),(this.value!==""||(i=Le(this,Ra))!=null&&i.hasAttribute(`${Le(this,Ca)}`))&&((a=Le(this,Ra))==null||a.setAttribute(`${Le(this,Ca)}`,`${this.value}`))}remove(...t){var i;t.forEach(a=>Le(this,Pi).delete(a)),(i=Le(this,Ra))==null||i.setAttribute(`${Le(this,Ca)}`,`${this.value}`)}contains(t){return Le(this,ti,pi).has(t)}toggle(t,i){return i!==void 0?i?(this.add(t),!0):(this.remove(t),!1):this.contains(t)?(this.remove(t),!1):(this.add(t),!0)}replace(t,i){return this.remove(t),this.add(i),t===i}}Ra=new WeakMap,Ca=new WeakMap,vs=new WeakMap,Pi=new WeakMap,ti=new WeakSet,pi=function(){return Le(this,Pi).size?Le(this,Pi):Le(this,vs)};let Rb=(e="")=>e.split(/\s+/),kh=(e="")=>{let[t,i,a]=e.split(":"),r=a?decodeURIComponent(a):void 0;return{kind:t==="cc"?wt.CAPTIONS:wt.SUBTITLES,language:i,label:r}},jn=(e="",t={})=>Rb(e).map(i=>{let a=kh(i);return{...t,...a}}),wh=e=>e?Array.isArray(e)?e.map(t=>typeof t=="string"?kh(t):t):typeof e=="string"?jn(e):[e]:[],Dl=({kind:e,label:t,language:i}={kind:"subtitles"})=>t?`${e==="captions"?"cc":"sb"}:${i}:${encodeURIComponent(t)}`:i,wr=(e=[])=>Array.prototype.map.call(e,Dl).join(" "),Cb=(e,t)=>i=>i[e]===t,Sh=e=>{let t=Object.entries(e).map(([i,a])=>Cb(i,a));return i=>t.every(a=>a(i))},Sr=(e,t=[],i=[])=>{let a=wh(i).map(Sh);Array.from(t).filter(r=>a.some(n=>n(r))).forEach(r=>{r.mode=e})},Qn=(e,t=()=>!0)=>{if(!(e!=null&&e.textTracks))return[];let i=typeof t=="function"?t:Sh(t);return Array.from(e.textTracks).filter(i)},Ih=e=>{var t;return!!((t=e.mediaSubtitlesShowing)!=null&&t.length)||e.hasAttribute(h.MEDIA_SUBTITLES_SHOWING)},Db=e=>{var t;let{media:i,fullscreenElement:a}=e;try{let r=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(r){let n=(t=a[r])==null?void 0:t.call(a);if(n instanceof Promise)return n.catch(()=>{})}else i!=null&&i.webkitEnterFullscreen?i.webkitEnterFullscreen():i!=null&&i.requestFullscreen&&i.requestFullscreen()}catch(r){console.error(r)}},Rh="exitFullscreen"in W?"exitFullscreen":"webkitExitFullscreen"in W?"webkitExitFullscreen":"webkitCancelFullScreen"in W?"webkitCancelFullScreen":void 0,Lb=e=>{var t;let{documentElement:i}=e;if(Rh){let a=(t=i==null?void 0:i[Rh])==null?void 0:t.call(i);if(a instanceof Promise)return a.catch(()=>{})}},Ir="fullscreenElement"in W?"fullscreenElement":"webkitFullscreenElement"in W?"webkitFullscreenElement":void 0,Mb=e=>{let{documentElement:t,media:i}=e,a=t==null?void 0:t[Ir];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===vb.FULLSCREEN?i:a},Ob=e=>{var t;let{media:i,documentElement:a,fullscreenElement:r=i}=e;if(!i||!a)return!1;let n=Mb(e);if(!n)return!1;if(n===r||n===i)return!0;if(n.localName.includes("-")){let s=n.shadowRoot;if(!(Ir in s))return Xt(n,r);for(;s!=null&&s[Ir];){if(s[Ir]===r)return!0;s=(t=s[Ir])==null?void 0:t.shadowRoot}}return!1},Nb="fullscreenEnabled"in W?"fullscreenEnabled":"webkitFullscreenEnabled"in W?"webkitFullscreenEnabled":void 0,xb=e=>{let{documentElement:t,media:i}=e;return!!(t!=null&&t[Nb])||i&&"webkitSupportsFullscreen"in i},Ll=()=>{var e;return qu||(qu=(e=W==null?void 0:W.createElement)==null?void 0:e.call(W,"video"))},Pb=async(e=Ll())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let i=new AbortController,a=await Promise.race([Ub(e,i.signal),Bb(e,t)]);return i.abort(),a},Ub=(e,t)=>new Promise(i=>{e.addEventListener("volumechange",()=>i(!0),{signal:t})}),Bb=async(e,t)=>{for(let i=0;i<10;i++){if(e.volume===t)return!1;await ih(10)}return e.volume!==t},Wb=/.*Version\/.*Safari\/.*/.test(_.navigator.userAgent),Ch=(e=Ll())=>(!_.matchMedia("(display-mode: standalone)").matches||!Wb)&&typeof(e==null?void 0:e.requestPictureInPicture)=="function",Dh=(e=Ll())=>xb({documentElement:W,media:e}),Hb=Dh(),Vb=Ch(),Fb=!!_.WebKitPlaybackTargetAvailabilityEvent,qb=!!_.chrome,Zn=e=>Qn(e.media,t=>[wt.SUBTITLES,wt.CAPTIONS].includes(t.kind)).sort((t,i)=>t.kind>=i.kind?1:-1),Lh=e=>Qn(e.media,t=>t.mode===ba.SHOWING&&[wt.SUBTITLES,wt.CAPTIONS].includes(t.kind)),Mh=(e,t)=>{let i=Zn(e),a=Lh(e),r=!!a.length;if(i.length){if(t===!1||r&&t!==!0)Sr(ba.DISABLED,i,a);else if(t===!0||!r&&t!==!1){let n=i[0],{options:s}=e;if(!(s!=null&&s.noSubtitlesLangPref)){let u=globalThis.localStorage.getItem("media-chrome-pref-subtitles-lang"),c=u?[u,...globalThis.navigator.languages]:globalThis.navigator.languages,m=i.filter(p=>c.some(b=>p.language.toLowerCase().startsWith(b.split("-")[0]))).sort((p,b)=>c.findIndex(g=>p.language.toLowerCase().startsWith(g.split("-")[0]))-c.findIndex(g=>b.language.toLowerCase().startsWith(g.split("-")[0])));m[0]&&(n=m[0])}let{language:o,label:l,kind:d}=n;Sr(ba.DISABLED,i,a),Sr(ba.SHOWING,i,[{language:o,label:l,kind:d}])}}},Ml=(e,t)=>e===t||e!=null&&t!=null&&typeof e==typeof t&&(!!(typeof e=="number"&&Number.isNaN(e)&&Number.isNaN(t))||typeof e=="object"&&(Array.isArray(e)?Kb(e,t):Object.entries(e).every(([i,a])=>i in t&&Ml(a,t[i])))),Kb=(e,t)=>{let i=Array.isArray(e),a=Array.isArray(t);return i===a&&(!i&&!a||e.length===t.length&&e.every((r,n)=>Ml(r,t[n])))},$b=Object.values(zt),Yb=Pb().then(e=>Zo=e),Gb=async(...e)=>{await Promise.all(e.filter(t=>t).map(async t=>{if(!("localName"in t&&t instanceof _.HTMLElement))return;let i=t.localName;if(!i.includes("-"))return;let a=_.customElements.get(i);a&&t instanceof a||(await _.customElements.whenDefined(i),_.customElements.upgrade(t))}))},Rr={mediaError:{get(e,t){let{media:i}=e;if((t==null?void 0:t.type)!=="playing")return i==null?void 0:i.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(e,t){var i;let{media:a}=e;if((t==null?void 0:t.type)!=="playing")return(i=a==null?void 0:a.error)==null?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(e,t){var i,a;let{media:r}=e;if((t==null?void 0:t.type)!=="playing")return(a=(i=r==null?void 0:r.error)==null?void 0:i.message)!=null?a:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.videoWidth)!=null?t:0},mediaEvents:["resize"]},mediaHeight:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.videoHeight)!=null?t:0},mediaEvents:["resize"]},mediaPaused:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.paused)==null||t},set(e,t){var i;let{media:a}=t;a&&(e?a.pause():(i=a.play())==null||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(e,t){let{media:i}=e;return!!i&&(t?t.type==="playing":!i.paused)},mediaEvents:["playing","emptied"]},mediaEnded:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.ended)!=null&&t},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.playbackRate)!=null?t:1},set(e,t){let{media:i}=t;i&&Number.isFinite(+e)&&(i.playbackRate=+e)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.muted)!=null&&t},set(e,t){let{media:i}=t;if(i){try{_.localStorage.setItem("media-chrome-pref-muted",e?"true":"false")}catch(a){console.debug("Error setting muted pref",a)}i.muted=e}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:i}}=t,{media:a}=t;if(a&&!a.muted&&!i)try{let r=_.localStorage.getItem("media-chrome-pref-muted")==="true";Rr.mediaMuted.set(r,t),e(r)}catch(r){console.debug("Error getting muted pref",r)}}]},mediaVolume:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.volume)!=null?t:1},set(e,t){let{media:i}=t;if(i){try{e==null?_.localStorage.removeItem("media-chrome-pref-volume"):_.localStorage.setItem("media-chrome-pref-volume",e.toString())}catch(a){console.debug("Error setting volume pref",a)}Number.isFinite(+e)&&(i.volume=+e)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:i}}=t;if(!i)try{let{media:a}=t;if(!a)return;let r=_.localStorage.getItem("media-chrome-pref-volume");if(r==null)return;Rr.mediaVolume.set(+r,t),e(+r)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return(t==null?void 0:t.volume)===void 0?"high":t.muted||t.volume===0?"off":t.volume<.5?"low":t.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(e){var t;let{media:i}=e;return(t=i==null?void 0:i.currentTime)!=null?t:0},set(e,t){let{media:i}=t;i&&wl(e)&&(i.currentTime=e)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:i}={}}=e;return i&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?i:Number.isFinite(t==null?void 0:t.duration)?t.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(e){let{media:t}=e;return(t==null?void 0:t.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(e){var t;let{media:i}=e;if(!((t=i==null?void 0:i.seekable)!=null&&t.length))return;let a=i.seekable.start(0),r=i.seekable.end(i.seekable.length-1);if(a||r)return[Number(a.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(e){var t;let{media:i}=e,a=(t=i==null?void 0:i.buffered)!=null?t:[];return Array.from(a).map((r,n)=>[Number(a.start(n).toFixed(3)),Number(a.end(n).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:i}={}}=e,a=[zt.LIVE,zt.ON_DEMAND].includes(i)?i:void 0;if(!t)return a;let{streamType:r}=t;if($b.includes(r))return r===zt.UNKNOWN?a:r;let n=t.duration;return n===1/0?zt.LIVE:Number.isFinite(n)?zt.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return Number.NaN;let{targetLiveWindow:i}=t,a=Rr.mediaStreamType.get(e);return(i==null||Number.isNaN(i))&&a===zt.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:i=10}={}}=e;if(!t)return!1;if(typeof t.liveEdgeStart=="number")return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(Rr.mediaStreamType.get(e)!==zt.LIVE)return!1;let a=t.seekable;if(!a)return!0;if(!a.length)return!1;let r=a.end(a.length-1)-i;return t.currentTime>=r},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get:e=>Zn(e).map(({kind:t,label:i,language:a})=>({kind:t,label:i,language:a})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get:e=>Lh(e).map(({kind:t,label:i,language:a})=>({kind:t,label:i,language:a})),mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var i,a;let{media:r,options:n}=t;if(!r)return;let s=o=>{var l;n.defaultSubtitles&&(o&&![wt.CAPTIONS,wt.SUBTITLES].includes((l=o==null?void 0:o.track)==null?void 0:l.kind)||Mh(t,!0))};return r.addEventListener("loadstart",s),(i=r.textTracks)==null||i.addEventListener("addtrack",s),(a=r.textTracks)==null||a.addEventListener("removetrack",s),()=>{var o,l;r.removeEventListener("loadstart",s),(o=r.textTracks)==null||o.removeEventListener("addtrack",s),(l=r.textTracks)==null||l.removeEventListener("removetrack",s)}}]},mediaChaptersCues:{get(e){var t;let{media:i}=e;if(!i)return[];let[a]=Qn(i,{kind:wt.CHAPTERS});return Array.from((t=a==null?void 0:a.cues)!=null?t:[]).map(({text:r,startTime:n,endTime:s})=>({text:r,startTime:n,endTime:s}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(!a)return;let r=a.querySelector('track[kind="chapters"][default][src]'),n=(i=a.shadowRoot)==null?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return r==null||r.addEventListener("load",e),n==null||n.addEventListener("load",e),()=>{r==null||r.removeEventListener("load",e),n==null||n.removeEventListener("load",e)}}]},mediaIsPip:{get(e){var t,i;let{media:a,documentElement:r}=e;if(!a||!r||!r.pictureInPictureElement)return!1;if(r.pictureInPictureElement===a)return!0;if(r.pictureInPictureElement instanceof HTMLMediaElement)return!!((t=a.localName)!=null&&t.includes("-"))&&Xt(a,r.pictureInPictureElement);if(r.pictureInPictureElement.localName.includes("-")){let n=r.pictureInPictureElement.shadowRoot;for(;n!=null&&n.pictureInPictureElement;){if(n.pictureInPictureElement===a)return!0;n=(i=n.pictureInPictureElement)==null?void 0:i.shadowRoot}}return!1},set(e,t){let{media:i}=t;if(i)if(e){if(!W.pictureInPictureEnabled)return void console.warn("MediaChrome: Picture-in-picture is not enabled");if(!i.requestPictureInPicture)return void console.warn("MediaChrome: The current media does not support picture-in-picture");let a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(r=>{if(r.code===11){if(!i.src)return void console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");if(i.readyState===0&&i.preload==="none"){let n=()=>{i.removeEventListener("loadedmetadata",s),i.preload="none"},s=()=>{i.requestPictureInPicture().catch(a),n()};i.addEventListener("loadedmetadata",s),i.preload="metadata",setTimeout(()=>{i.readyState===0&&a(),n()},1e3)}else throw r}else throw r})}else W.pictureInPictureElement&&W.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(e){var t;let{media:i}=e;return[...(t=i==null?void 0:i.videoRenditions)!=null?t:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(e){var t,i,a;let{media:r}=e;return(a=(i=r==null?void 0:r.videoRenditions)==null?void 0:i[(t=r.videoRenditions)==null?void 0:t.selectedIndex])==null?void 0:a.id},set(e,t){let{media:i}=t;if(!(i!=null&&i.videoRenditions))return void console.warn("MediaController: Rendition selection not supported by this media.");let a=Array.prototype.findIndex.call(i.videoRenditions,r=>r.id==e);i.videoRenditions.selectedIndex!=a&&(i.videoRenditions.selectedIndex=a)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(e){var t;let{media:i}=e;return[...(t=i==null?void 0:i.audioTracks)!=null?t:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(e){var t,i;let{media:a}=e;return(i=[...(t=a==null?void 0:a.audioTracks)!=null?t:[]].find(r=>r.enabled))==null?void 0:i.id},set(e,t){let{media:i}=t;if(!(i!=null&&i.audioTracks))return void console.warn("MediaChrome: Audio track selection not supported by this media.");for(let a of i.audioTracks)a.enabled=e==a.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get:e=>Ob(e),set(e,t){e?Db(t):Lb(t)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(e){var t;let{media:i}=e;return!!(i!=null&&i.remote)&&((t=i.remote)==null?void 0:t.state)!=="disconnected"&&!!i.remote.state},set(e,t){var i,a;let{media:r}=t;if(r&&(!e||((i=r.remote)==null?void 0:i.state)==="disconnected")&&(e||((a=r.remote)==null?void 0:a.state)==="connected")){if(typeof r.remote.prompt!="function")return void console.warn("MediaChrome: Casting is not supported in this environment");r.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get:()=>!1,set(e,t){let{media:i}=t;if(i){if(!(i.webkitShowPlaybackTargetPicker&&_.WebKitPlaybackTargetAvailabilityEvent))return void console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!Hb||!Dh(t))return it.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!Vb||!Ch(t))return it.UNSUPPORTED}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(Zo===!1||(t==null?void 0:t.volume)==null)return it.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{Zo==null&&Yb.then(t=>e(t?void 0:it.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t="not-available"}={}){var i;let{media:a}=e;return qb&&((i=a==null?void 0:a.remote)!=null&&i.state)?t!=null&&t!=="available"?it.UNAVAILABLE:void 0:it.UNSUPPORTED},stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(a)return a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a==null?void 0:a.remote)==null||i.watchAvailability(r=>{e({availability:r?"available":"not-available"})}).catch(r=>{r.name==="NotSupportedError"?e({availability:null}):e({availability:"not-available"})}),()=>{var r;(r=a==null?void 0:a.remote)==null||r.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get:(e,t)=>Fb?(t==null?void 0:t.availability)==="not-available"?it.UNAVAILABLE:void 0:it.UNSUPPORTED,mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(e,t)=>{var i;let{media:a}=t;if(a)return a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a==null?void 0:a.remote)==null||i.watchAvailability(r=>{e({availability:r?"available":"not-available"})}).catch(r=>{r.name==="NotSupportedError"?e({availability:null}):e({availability:"not-available"})}),()=>{var r;(r=a==null?void 0:a.remote)==null||r.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){var t;let{media:i}=e;return i!=null&&i.videoRenditions?(t=i.videoRenditions)!=null&&t.length?void 0:it.UNAVAILABLE:it.UNSUPPORTED},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(e){var t,i;let{media:a}=e;return a!=null&&a.audioTracks?((i=(t=a.audioTracks)==null?void 0:t.length)!=null?i:0)<=1?it.UNAVAILABLE:void 0:it.UNSUPPORTED},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]}},jb={[N.MEDIA_PREVIEW_REQUEST](e,t,{detail:i}){var a,r,n;let s,o,{media:l}=t,d=i!=null?i:void 0;if(l&&d!=null){let[m]=Qn(l,{kind:wt.METADATA,label:"thumbnails"}),p=Array.prototype.find.call((a=m==null?void 0:m.cues)!=null?a:[],(b,g,E)=>g===0?b.endTime>d:g===E.length-1?b.startTime<=d:b.startTime<=d&&b.endTime>d);if(p){let b=/'^(?:[a-z]+:)?\/\//i.test(p.text)||(r=l==null?void 0:l.querySelector('track[label="thumbnails"]'))==null?void 0:r.src,g=new URL(p.text,b);o=new URLSearchParams(g.hash).get("#xywh").split(",").map(E=>+E),s=g.href}}let u=e.mediaDuration.get(t),c=(n=e.mediaChaptersCues.get(t).find((m,p,b)=>p===b.length-1&&u===m.endTime?m.startTime<=d&&m.endTime>=d:m.startTime<=d&&m.endTime>d))==null?void 0:n.text;return i!=null&&c==null&&(c=""),{mediaPreviewTime:d,mediaPreviewImage:s,mediaPreviewCoords:o,mediaPreviewChapter:c}},[N.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[N.MEDIA_PLAY_REQUEST](e,t){var i,a,r,n;let s=e.mediaStreamType.get(t)===zt.LIVE,o=!((i=t.options)!=null&&i.noAutoSeekToLive),l=e.mediaTargetLiveWindow.get(t)>0;if(s&&o&&!l){let d=(a=e.mediaSeekable.get(t))==null?void 0:a[1];if(d){let u=(n=(r=t.options)==null?void 0:r.seekToLiveOffset)!=null?n:0;e.mediaCurrentTime.set(d-u,t)}}e.mediaPaused.set(!1,t)},[N.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:i}){e.mediaPlaybackRate.set(i,t)},[N.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[N.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[N.MEDIA_VOLUME_REQUEST](e,t,{detail:i}){i&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(i,t)},[N.MEDIA_SEEK_REQUEST](e,t,{detail:i}){e.mediaCurrentTime.set(i,t)},[N.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){var i,a,r;let n=(i=e.mediaSeekable.get(t))==null?void 0:i[1];if(Number.isNaN(Number(n)))return;let s=(r=(a=t.options)==null?void 0:a.seekToLiveOffset)!=null?r:0;e.mediaCurrentTime.set(n-s,t)},[N.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:i}){var a;let{options:r}=t,n=Zn(t),s=wh(i),o=(a=s[0])==null?void 0:a.language;o&&!r.noSubtitlesLangPref&&_.localStorage.setItem("media-chrome-pref-subtitles-lang",o),Sr(ba.SHOWING,n,s)},[N.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:i}){let a=Zn(t);Sr(ba.DISABLED,a,i!=null?i:[])},[N.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:i}){Mh(t,i)},[N.MEDIA_RENDITION_REQUEST](e,t,{detail:i}){e.mediaRenditionSelected.set(i,t)},[N.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:i}){e.mediaAudioTrackEnabled.set(i,t)},[N.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[N.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[N.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t)},[N.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[N.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[N.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[N.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},Qb=({media:e,fullscreenElement:t,documentElement:i,stateMediator:a=Rr,requestMap:r=jb,options:n={},monitorStateOwnersOnlyWithSubscriptions:s=!0})=>{let o,l=[],d={options:{...n}},u=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),c=g=>{g!=null&&(Ml(g,u)||(u=Object.freeze({...u,...g}),l.forEach(E=>E(u))))},m=()=>{c(Object.entries(a).reduce((g,[E,{get:v}])=>(g[E]=v(d),g),{}))},p={},b=async(g,E)=>{var v,T,A,k,R,w,I,C,x,F,j,be,Ue,et,Se,Be;let $e=!!o;if(o={...d,...o!=null?o:{},...g},$e)return;await Gb(...Object.values(g));let Ve=l.length>0&&E===0&&s,oi=d.media!==o.media,ki=((v=d.media)==null?void 0:v.textTracks)!==((T=o.media)==null?void 0:T.textTracks),$t=((A=d.media)==null?void 0:A.videoRenditions)!==((k=o.media)==null?void 0:k.videoRenditions),cr=((R=d.media)==null?void 0:R.audioTracks)!==((w=o.media)==null?void 0:w.audioTracks),Ye=((I=d.media)==null?void 0:I.remote)!==((C=o.media)==null?void 0:C.remote),Yt=d.documentElement!==o.documentElement,jo=!!d.media&&(oi||Ve),Jv=!!((x=d.media)!=null&&x.textTracks)&&(ki||Ve),eE=!!((F=d.media)!=null&&F.videoRenditions)&&($t||Ve),tE=!!((j=d.media)!=null&&j.audioTracks)&&(cr||Ve),iE=!!((be=d.media)!=null&&be.remote)&&(Ye||Ve),aE=!!d.documentElement&&(Yt||Ve),rE=jo||Jv||eE||tE||iE||aE,hr=l.length===0&&E===1&&s,nE=!!o.media&&(oi||hr),sE=!!((Ue=o.media)!=null&&Ue.textTracks)&&(ki||hr),oE=!!((et=o.media)!=null&&et.videoRenditions)&&($t||hr),lE=!!((Se=o.media)!=null&&Se.audioTracks)&&(cr||hr),dE=!!((Be=o.media)!=null&&Be.remote)&&(Ye||hr),uE=!!o.documentElement&&(Yt||hr),cE=nE||sE||oE||lE||dE||uE;if(!(rE||cE)){Object.entries(o).forEach(([oe,In])=>{d[oe]=In}),m(),o=void 0;return}Object.entries(a).forEach(([oe,{get:In,mediaEvents:Z1=[],textTracksEvents:z1=[],videoRenditionsEvents:X1=[],audioTracksEvents:J1=[],remoteEvents:e_=[],rootEvents:t_=[],stateOwnersUpdateHandlers:i_=[]}])=>{let xe;p[oe]||(p[oe]={});let tt=ge=>{c({[oe]:In(d,ge)})};xe=p[oe].mediaEvents,Z1.forEach(ge=>{xe&&jo&&(d.media.removeEventListener(ge,xe),p[oe].mediaEvents=void 0),nE&&(o.media.addEventListener(ge,tt),p[oe].mediaEvents=tt)}),xe=p[oe].textTracksEvents,z1.forEach(ge=>{var ft,_t;xe&&Jv&&((ft=d.media.textTracks)==null||ft.removeEventListener(ge,xe),p[oe].textTracksEvents=void 0),sE&&((_t=o.media.textTracks)==null||_t.addEventListener(ge,tt),p[oe].textTracksEvents=tt)}),xe=p[oe].videoRenditionsEvents,X1.forEach(ge=>{var ft,_t;xe&&eE&&((ft=d.media.videoRenditions)==null||ft.removeEventListener(ge,xe),p[oe].videoRenditionsEvents=void 0),oE&&((_t=o.media.videoRenditions)==null||_t.addEventListener(ge,tt),p[oe].videoRenditionsEvents=tt)}),xe=p[oe].audioTracksEvents,J1.forEach(ge=>{var ft,_t;xe&&tE&&((ft=d.media.audioTracks)==null||ft.removeEventListener(ge,xe),p[oe].audioTracksEvents=void 0),lE&&((_t=o.media.audioTracks)==null||_t.addEventListener(ge,tt),p[oe].audioTracksEvents=tt)}),xe=p[oe].remoteEvents,e_.forEach(ge=>{var ft,_t;xe&&iE&&((ft=d.media.remote)==null||ft.removeEventListener(ge,xe),p[oe].remoteEvents=void 0),dE&&((_t=o.media.remote)==null||_t.addEventListener(ge,tt),p[oe].remoteEvents=tt)}),xe=p[oe].rootEvents,t_.forEach(ge=>{xe&&aE&&(d.documentElement.removeEventListener(ge,xe),p[oe].rootEvents=void 0),uE&&(o.documentElement.addEventListener(ge,tt),p[oe].rootEvents=tt)});let hE=p[oe].stateOwnersUpdateHandlers;i_.forEach(ge=>{hE&&rE&&hE(),cE&&(p[oe].stateOwnersUpdateHandlers=ge(tt,o))})}),Object.entries(o).forEach(([oe,In])=>{d[oe]=In}),m(),o=void 0};return b({media:e,fullscreenElement:t,documentElement:i,options:n}),{dispatch(g){let{type:E,detail:v}=g;if(r[E]&&u.mediaErrorCode==null)return void c(r[E](a,d,g));E==="mediaelementchangerequest"?b({media:v}):E==="fullscreenelementchangerequest"?b({fullscreenElement:v}):E==="documentelementchangerequest"?b({documentElement:v}):E==="optionschangerequest"&&Object.entries(v!=null?v:{}).forEach(([T,A])=>{d.options[T]=A})},getState:()=>u,subscribe:g=>(b({},l.length+1),l.push(g),g(u),()=>{let E=l.indexOf(g);E>=0&&(b({},l.length-1),l.splice(E,1))})}};var Ol=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Y=(e,t,i)=>(Ol(e,t,"read from private field"),i?i.call(e):t.get(e)),Jt=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ui=(e,t,i,a)=>(Ol(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),ci=(e,t,i)=>(Ol(e,t,"access private method"),i);let Oh=["ArrowLeft","ArrowRight","Enter"," ","f","m","k","c"],M={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYS_USED:"keysused",LIVE_EDGE_OFFSET:"liveedgeoffset",SEEK_TO_LIVE_OFFSET:"seektoliveoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_HOTKEYS:"nohotkeys",NO_VOLUME_PREF:"novolumepref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_DEFAULT_STORE:"nodefaultstore",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",LANG:"lang"};class Nh extends Th{constructor(){super(),Jt(this,bs),Jt(this,Da),Jt(this,gs),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,Jt(this,Ui,new Gn(this,M.HOTKEYS)),Jt(this,Wr,void 0),Jt(this,ne,void 0),Jt(this,Hr,void 0),Jt(this,Ct,void 0),Jt(this,Es,i=>{var a;(a=Y(this,ne))==null||a.dispatch(i)}),this.associateElement(this);let t={};ui(this,Hr,i=>{Object.entries(i).forEach(([a,r])=>{if(a in t&&t[a]===r)return;this.propagateMediaState(a,r);let n=a.toLowerCase(),s=new _.CustomEvent(pb[n],{composed:!0,detail:r});this.dispatchEvent(s)}),t=i}),this.enableHotkeys()}static get observedAttributes(){return super.observedAttributes.concat(M.NO_HOTKEYS,M.HOTKEYS,M.DEFAULT_STREAM_TYPE,M.DEFAULT_SUBTITLES,M.DEFAULT_DURATION,M.LANG)}get mediaStore(){return Y(this,ne)}set mediaStore(t){var i,a;if(Y(this,ne)&&((i=Y(this,Ct))==null||i.call(this),ui(this,Ct,void 0)),ui(this,ne,t),!Y(this,ne)&&!this.hasAttribute(M.NO_DEFAULT_STORE))return void ci(this,bs,Ql).call(this);ui(this,Ct,(a=Y(this,ne))==null?void 0:a.subscribe(Y(this,Hr)))}get fullscreenElement(){var t;return(t=Y(this,Wr))!=null?t:this}set fullscreenElement(t){var i;this.hasAttribute(M.FULLSCREEN_ELEMENT)&&this.removeAttribute(M.FULLSCREEN_ELEMENT),ui(this,Wr,t),(i=Y(this,ne))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return Q(this,M.DEFAULT_SUBTITLES)}set defaultSubtitles(t){Z(this,M.DEFAULT_SUBTITLES,t)}get defaultStreamType(){return ue(this,M.DEFAULT_STREAM_TYPE)}set defaultStreamType(t){ce(this,M.DEFAULT_STREAM_TYPE,t)}get defaultDuration(){return de(this,M.DEFAULT_DURATION)}set defaultDuration(t){ve(this,M.DEFAULT_DURATION,t)}get noHotkeys(){return Q(this,M.NO_HOTKEYS)}set noHotkeys(t){Z(this,M.NO_HOTKEYS,t)}get keysUsed(){return ue(this,M.KEYS_USED)}set keysUsed(t){ce(this,M.KEYS_USED,t)}get liveEdgeOffset(){return de(this,M.LIVE_EDGE_OFFSET)}set liveEdgeOffset(t){ve(this,M.LIVE_EDGE_OFFSET,t)}get noAutoSeekToLive(){return Q(this,M.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(t){Z(this,M.NO_AUTO_SEEK_TO_LIVE,t)}get noVolumePref(){return Q(this,M.NO_VOLUME_PREF)}set noVolumePref(t){Z(this,M.NO_VOLUME_PREF,t)}get noSubtitlesLangPref(){return Q(this,M.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(t){Z(this,M.NO_SUBTITLES_LANG_PREF,t)}get noDefaultStore(){return Q(this,M.NO_DEFAULT_STORE)}set noDefaultStore(t){Z(this,M.NO_DEFAULT_STORE,t)}attributeChangedCallback(t,i,a){var r,n,s,o,l,d,u,c;if(super.attributeChangedCallback(t,i,a),t===M.NO_HOTKEYS)a!==i&&a===""?(this.hasAttribute(M.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):a!==i&&a===null&&this.enableHotkeys();else if(t===M.HOTKEYS)Y(this,Ui).value=a;else if(t===M.DEFAULT_SUBTITLES&&a!==i)(r=Y(this,ne))==null||r.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(M.DEFAULT_SUBTITLES)}});else if(t===M.DEFAULT_STREAM_TYPE)(s=Y(this,ne))==null||s.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(n=this.getAttribute(M.DEFAULT_STREAM_TYPE))!=null?n:void 0}});else if(t===M.LIVE_EDGE_OFFSET)(o=Y(this,ne))==null||o.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(M.LIVE_EDGE_OFFSET)?+this.getAttribute(M.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(M.SEEK_TO_LIVE_OFFSET)?void 0:+this.getAttribute(M.LIVE_EDGE_OFFSET)}});else if(t===M.SEEK_TO_LIVE_OFFSET)(l=Y(this,ne))==null||l.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(M.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(M.SEEK_TO_LIVE_OFFSET):void 0}});else if(t===M.NO_AUTO_SEEK_TO_LIVE)(d=Y(this,ne))==null||d.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(M.NO_AUTO_SEEK_TO_LIVE)}});else if(t===M.FULLSCREEN_ELEMENT){let m=a?(u=this.getRootNode())==null?void 0:u.getElementById(a):void 0;ui(this,Wr,m),(c=Y(this,ne))==null||c.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else t===M.LANG&&a!==i&&Tb(a)}connectedCallback(){var t,i;Y(this,ne)||this.hasAttribute(M.NO_DEFAULT_STORE)||ci(this,bs,Ql).call(this),(t=Y(this,ne))==null||t.dispatch({type:"documentelementchangerequest",detail:W}),super.connectedCallback(),Y(this,ne)&&!Y(this,Ct)&&ui(this,Ct,(i=Y(this,ne))==null?void 0:i.subscribe(Y(this,Hr))),this.enableHotkeys()}disconnectedCallback(){var t,i,a,r;(t=super.disconnectedCallback)==null||t.call(this),Y(this,ne)&&((i=Y(this,ne))==null||i.dispatch({type:"documentelementchangerequest",detail:void 0}),(a=Y(this,ne))==null||a.dispatch({type:N.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})),Y(this,Ct)&&((r=Y(this,Ct))==null||r.call(this),ui(this,Ct,void 0))}mediaSetCallback(t){var i;super.mediaSetCallback(t),(i=Y(this,ne))==null||i.dispatch({type:"mediaelementchangerequest",detail:t}),t.hasAttribute("tabindex")||(t.tabIndex=-1)}mediaUnsetCallback(t){var i;super.mediaUnsetCallback(t),(i=Y(this,ne))==null||i.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(t,i){Bh(this.mediaStateReceivers,t,i)}associateElement(t){if(!t)return;let{associatedElementSubscriptions:i}=this;if(i.has(t))return;let a=tg(t,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(N).forEach(r=>{t.addEventListener(r,Y(this,Es))}),i.set(t,a)}unassociateElement(t){if(!t)return;let{associatedElementSubscriptions:i}=this;i.has(t)&&(i.get(t)(),i.delete(t),Object.values(N).forEach(a=>{t.removeEventListener(a,Y(this,Es))}))}registerMediaStateReceiver(t){if(!t)return;let i=this.mediaStateReceivers;!(i.indexOf(t)>-1)&&(i.push(t),Y(this,ne)&&Object.entries(Y(this,ne).getState()).forEach(([a,r])=>{Bh([t],a,r)}))}unregisterMediaStateReceiver(t){let i=this.mediaStateReceivers,a=i.indexOf(t);a<0||i.splice(a,1)}enableHotkeys(){this.addEventListener("keydown",ci(this,gs,Zl))}disableHotkeys(){this.removeEventListener("keydown",ci(this,gs,Zl)),this.removeEventListener("keyup",ci(this,Da,Vr))}get hotkeys(){return ue(this,M.HOTKEYS)}set hotkeys(t){ce(this,M.HOTKEYS,t)}keyboardShortcutHandler(t){var i,a,r,n,s;let o,l,d,u=t.target;if(!(((r=(a=(i=u.getAttribute(M.KEYS_USED))==null?void 0:i.split(" "))!=null?a:u==null?void 0:u.keysUsed)!=null?r:[]).map(c=>c==="Space"?" ":c).filter(Boolean).includes(t.key)||Y(this,Ui).contains(`no${t.key.toLowerCase()}`))&&!(t.key===" "&&Y(this,Ui).contains("nospace")))switch(t.key){case" ":case"k":o=Y(this,ne).getState().mediaPaused?N.MEDIA_PLAY_REQUEST:N.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new _.CustomEvent(o,{composed:!0,bubbles:!0}));break;case"m":o=this.mediaStore.getState().mediaVolumeLevel==="off"?N.MEDIA_UNMUTE_REQUEST:N.MEDIA_MUTE_REQUEST,this.dispatchEvent(new _.CustomEvent(o,{composed:!0,bubbles:!0}));break;case"f":o=this.mediaStore.getState().mediaIsFullscreen?N.MEDIA_EXIT_FULLSCREEN_REQUEST:N.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new _.CustomEvent(o,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new _.CustomEvent(N.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":{let c=this.hasAttribute(M.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(M.KEYBOARD_BACKWARD_SEEK_OFFSET):10;l=Math.max(((n=this.mediaStore.getState().mediaCurrentTime)!=null?n:0)-c,0),d=new _.CustomEvent(N.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(d);break}case"ArrowRight":{let c=this.hasAttribute(M.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(M.KEYBOARD_FORWARD_SEEK_OFFSET):10;l=Math.max(((s=this.mediaStore.getState().mediaCurrentTime)!=null?s:0)+c,0),d=new _.CustomEvent(N.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:l}),this.dispatchEvent(d)}}}}Ui=new WeakMap,Wr=new WeakMap,ne=new WeakMap,Hr=new WeakMap,Ct=new WeakMap,Es=new WeakMap,bs=new WeakSet,Ql=function(){var e;this.mediaStore=Qb({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(M.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(M.DEFAULT_DURATION)?+this.getAttribute(M.DEFAULT_DURATION):void 0,defaultStreamType:(e=this.getAttribute(M.DEFAULT_STREAM_TYPE))!=null?e:void 0,liveEdgeOffset:this.hasAttribute(M.LIVE_EDGE_OFFSET)?+this.getAttribute(M.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(M.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(M.SEEK_TO_LIVE_OFFSET):this.hasAttribute(M.LIVE_EDGE_OFFSET)?+this.getAttribute(M.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(M.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(M.NO_VOLUME_PREF),noSubtitlesLangPref:this.hasAttribute(M.NO_SUBTITLES_LANG_PREF)}})},Da=new WeakSet,Vr=function(e){let{key:t}=e;if(!Oh.includes(t))return void this.removeEventListener("keyup",ci(this,Da,Vr));this.keyboardShortcutHandler(e)},gs=new WeakSet,Zl=function(e){let{metaKey:t,altKey:i,key:a}=e;if(t||i||!Oh.includes(a))return void this.removeEventListener("keyup",ci(this,Da,Vr));[" ","ArrowLeft","ArrowRight"].includes(a)&&!(Y(this,Ui).contains(`no${a.toLowerCase()}`)||a===" "&&Y(this,Ui).contains("nospace"))&&e.preventDefault(),this.addEventListener("keyup",ci(this,Da,Vr),{once:!0})};let Zb=Object.values(h),zb=Object.values(Xc),xh=e=>{var t,i,a,r;let{observedAttributes:n}=e.constructor;!n&&((t=e.nodeName)!=null&&t.includes("-"))&&(_.customElements.upgrade(e),{observedAttributes:n}=e.constructor);let s=(r=(a=(i=e==null?void 0:e.getAttribute)==null?void 0:i.call(e,z.MEDIA_CHROME_ATTRIBUTES))==null?void 0:a.split)==null?void 0:r.call(a,/\s+/);return Array.isArray(n||s)?(n||s).filter(o=>Zb.includes(o)):[]},Xb=e=>{var t,i;return(t=e.nodeName)!=null&&t.includes("-")&&_.customElements.get((i=e.nodeName)==null?void 0:i.toLowerCase())&&!(e instanceof _.customElements.get(e.nodeName.toLowerCase()))&&_.customElements.upgrade(e),zb.some(a=>a in e)},Nl=e=>Xb(e)||!!xh(e).length,Ph=e=>{var t;return(t=e==null?void 0:e.join)==null?void 0:t.call(e,":")},Uh={[h.MEDIA_SUBTITLES_LIST]:wr,[h.MEDIA_SUBTITLES_SHOWING]:wr,[h.MEDIA_SEEKABLE]:Ph,[h.MEDIA_BUFFERED]:e=>e==null?void 0:e.map(Ph).join(" "),[h.MEDIA_PREVIEW_COORDS]:e=>e==null?void 0:e.join(" "),[h.MEDIA_RENDITION_LIST]:function(e){return e==null?void 0:e.map(Eb).join(" ")},[h.MEDIA_AUDIO_TRACK_LIST]:function(e){return e==null?void 0:e.map(gb).join(" ")}},Jb=async(e,t,i)=>{var a,r;if(e.isConnected||await ih(0),typeof i=="boolean"||i==null)return Z(e,t,i);if(typeof i=="number")return ve(e,t,i);if(typeof i=="string")return ce(e,t,i);if(Array.isArray(i)&&!i.length)return e.removeAttribute(t);let n=(r=(a=Uh[t])==null?void 0:a.call(Uh,i))!=null?r:i;return e.setAttribute(t,n)},eg=e=>{var t;return!!((t=e.closest)!=null&&t.call(e,'*[slot="media"]'))},Mi=(e,t)=>{if(eg(e))return;let i=(r,n)=>{var s,o;Nl(r)&&n(r);let{children:l=[]}=r!=null?r:{};[...l,...(o=(s=r==null?void 0:r.shadowRoot)==null?void 0:s.children)!=null?o:[]].forEach(d=>Mi(d,n))},a=e==null?void 0:e.nodeName.toLowerCase();if(a.includes("-")&&!Nl(e))return void _.customElements.whenDefined(a).then(()=>{i(e,t)});i(e,t)},Bh=(e,t,i)=>{e.forEach(a=>{if(t in a){a[t]=i;return}let r=xh(a),n=t.toLowerCase();r.includes(n)&&Jb(a,n,i)})},tg=(e,t,i)=>{Mi(e,t);let a=l=>{var d;t((d=l==null?void 0:l.composedPath()[0])!=null?d:l.target)},r=l=>{var d;i((d=l==null?void 0:l.composedPath()[0])!=null?d:l.target)};e.addEventListener(N.REGISTER_MEDIA_STATE_RECEIVER,a),e.addEventListener(N.UNREGISTER_MEDIA_STATE_RECEIVER,r);let n=[],s=l=>{let d=l.target;d.name!=="media"&&(n.forEach(u=>Mi(u,i)),(n=[...d.assignedElements({flatten:!0})]).forEach(u=>Mi(u,t)))};e.addEventListener("slotchange",s);let o=new MutationObserver(l=>{l.forEach(d=>{let{addedNodes:u=[],removedNodes:c=[],type:m,target:p,attributeName:b}=d;m==="childList"?(Array.prototype.forEach.call(u,g=>Mi(g,t)),Array.prototype.forEach.call(c,g=>Mi(g,i))):m==="attributes"&&b===z.MEDIA_CHROME_ATTRIBUTES&&(Nl(p)?t(p):i(p))})});return o.observe(e,{childList:!0,attributes:!0,subtree:!0}),()=>{Mi(e,i),e.removeEventListener("slotchange",s),o.disconnect(),e.removeEventListener(N.REGISTER_MEDIA_STATE_RECEIVER,a),e.removeEventListener(N.UNREGISTER_MEDIA_STATE_RECEIVER,r)}};_.customElements.get("media-controller")||_.customElements.define("media-controller",Nh);var xl=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ke=(e,t,i)=>(xl(e,t,"read from private field"),i?i.call(e):t.get(e)),ya=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},zn=(e,t,i,a)=>(xl(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),ig=(e,t,i)=>(xl(e,t,"access private method"),i);let hi={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"},Wh=W.createElement("template");Wh.innerHTML=`
<style>
  :host {
    position: relative;
    font: var(--media-font,
      var(--media-font-weight, bold)
      var(--media-font-size, 14px) /
      var(--media-text-content-height, var(--media-control-height, 24px))
      var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
    color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
    background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
    padding: var(--media-button-padding, var(--media-control-padding, 10px));
    justify-content: var(--media-button-justify-content, center);
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    box-sizing: border-box;
    transition: background .15s linear;
    pointer-events: auto;
    cursor: var(--media-cursor, pointer);
    -webkit-tap-highlight-color: transparent;
  }

  
  :host(:focus-visible) {
    box-shadow: inset 0 0 0 2px rgb(27 127 204 / .9);
    outline: 0;
  }
  
  :host(:where(:focus)) {
    box-shadow: none;
    outline: 0;
  }

  :host(:hover) {
    background: var(--media-control-hover-background, rgba(50 50 70 / .7));
  }

  svg, img, ::slotted(svg), ::slotted(img) {
    width: var(--media-button-icon-width);
    height: var(--media-button-icon-height, var(--media-control-height, 24px));
    transform: var(--media-button-icon-transform);
    transition: var(--media-button-icon-transition);
    fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
    vertical-align: middle;
    max-width: 100%;
    max-height: 100%;
    min-width: 100%;
  }

media-tooltip {
     
    max-width: 100vw;
    overflow-x: clip;
    opacity: 0;
    transform: scaleX(0);
    transform-origin: left center;
    transition: opacity .3s, transform .3s;
  }

  :host(:hover) media-tooltip,
  :host(:focus-visible) media-tooltip {
    opacity: 1;
    transform: scaleX(1);
    transition: opacity .3s, transform .3s;
  }

  :host([notooltip]) slot[name="tooltip"] {
    display: none;
  }
</style>

<slot name="tooltip">
  <media-tooltip part="tooltip" aria-hidden="true">
    <slot name="tooltip-content"></slot>
  </media-tooltip>
</slot>
`;class Ze extends _.HTMLElement{constructor(t={}){var i;if(super(),ya(this,zl),ya(this,Dt,void 0),this.preventClick=!1,this.tooltipEl=null,this.tooltipContent="",ya(this,La,a=>{this.preventClick||this.handleClick(a),setTimeout(ke(this,vi),0)}),ya(this,vi,()=>{var a,r;(r=(a=this.tooltipEl)==null?void 0:a.updateXOffset)==null||r.call(a)}),ya(this,Ma,a=>{let{key:r}=a;if(!this.keysUsed.includes(r))return void this.removeEventListener("keyup",ke(this,Ma));this.preventClick||this.handleClick(a)}),ya(this,fs,a=>{let{metaKey:r,altKey:n,key:s}=a;if(r||n||!this.keysUsed.includes(s))return void this.removeEventListener("keyup",ke(this,Ma));this.addEventListener("keyup",ke(this,Ma),{once:!0})}),!this.shadowRoot){this.attachShadow({mode:"open"});let a=Wh.content.cloneNode(!0);this.nativeEl=a;let r=t.slotTemplate;r||((r=W.createElement("template")).innerHTML=`<slot>${t.defaultContent||""}</slot>`),t.tooltipContent&&(a.querySelector('slot[name="tooltip-content"]').innerHTML=(i=t.tooltipContent)!=null?i:"",this.tooltipContent=t.tooltipContent),this.nativeEl.appendChild(r.content.cloneNode(!0)),this.shadowRoot.appendChild(a)}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",hi.TOOLTIP_PLACEMENT,z.MEDIA_CONTROLLER]}enable(){this.addEventListener("click",ke(this,La)),this.addEventListener("keydown",ke(this,fs)),this.tabIndex=0}disable(){this.removeEventListener("click",ke(this,La)),this.removeEventListener("keydown",ke(this,fs)),this.removeEventListener("keyup",ke(this,Ma)),this.tabIndex=-1}attributeChangedCallback(t,i,a){var r,n,s,o,l;t===z.MEDIA_CONTROLLER?(i&&((n=(r=ke(this,Dt))==null?void 0:r.unassociateElement)==null||n.call(r,this),zn(this,Dt,null)),a&&this.isConnected&&(zn(this,Dt,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=ke(this,Dt))==null?void 0:o.associateElement)==null||l.call(o,this))):t==="disabled"&&a!==i?a==null?this.enable():this.disable():t===hi.TOOLTIP_PLACEMENT&&this.tooltipEl&&a!==i&&(this.tooltipEl.placement=a),ke(this,vi).call(this)}connectedCallback(){var t,i,a;let{style:r}=Ae(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let n=this.getAttribute(z.MEDIA_CONTROLLER);n&&(zn(this,Dt,(t=this.getRootNode())==null?void 0:t.getElementById(n)),(a=(i=ke(this,Dt))==null?void 0:i.associateElement)==null||a.call(i,this)),_.customElements.whenDefined("media-tooltip").then(()=>ig(this,zl,$m).call(this))}disconnectedCallback(){var t,i;this.disable(),(i=(t=ke(this,Dt))==null?void 0:t.unassociateElement)==null||i.call(t,this),zn(this,Dt,null),this.removeEventListener("mouseenter",ke(this,vi)),this.removeEventListener("focus",ke(this,vi)),this.removeEventListener("click",ke(this,La))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return ue(this,hi.TOOLTIP_PLACEMENT)}set tooltipPlacement(t){ce(this,hi.TOOLTIP_PLACEMENT,t)}get mediaController(){return ue(this,z.MEDIA_CONTROLLER)}set mediaController(t){ce(this,z.MEDIA_CONTROLLER,t)}get disabled(){return Q(this,hi.DISABLED)}set disabled(t){Z(this,hi.DISABLED,t)}get noTooltip(){return Q(this,hi.NO_TOOLTIP)}set noTooltip(t){Z(this,hi.NO_TOOLTIP,t)}handleClick(t){}}Dt=new WeakMap,La=new WeakMap,vi=new WeakMap,Ma=new WeakMap,fs=new WeakMap,zl=new WeakSet,$m=function(){this.addEventListener("mouseenter",ke(this,vi)),this.addEventListener("focus",ke(this,vi)),this.addEventListener("click",ke(this,La));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},_.customElements.get("media-chrome-button")||_.customElements.define("media-chrome-button",Ze);let Hh=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,Vh=W.createElement("template");Vh.innerHTML=`
  <style>
    :host([${h.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
      display: none !important;
    }

    
    :host(:not([${h.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
      display: none !important;
    }

    :host([${h.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
    :host(:not([${h.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="enter">${Hh}</slot>
    <slot name="exit">${Hh}</slot>
  </slot>
`;let ag=`
  <slot name="tooltip-enter">${P("start airplay")}</slot>
  <slot name="tooltip-exit">${P("stop airplay")}</slot>
`,Fh=e=>{let t=e.mediaIsAirplaying?P("stop airplay"):P("start airplay");e.setAttribute("aria-label",t)};class rg extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_IS_AIRPLAYING,h.MEDIA_AIRPLAY_UNAVAILABLE]}constructor(t={}){super({slotTemplate:Vh,tooltipContent:ag,...t})}connectedCallback(){super.connectedCallback(),Fh(this)}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_IS_AIRPLAYING&&Fh(this)}get mediaIsAirplaying(){return Q(this,h.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(t){Z(this,h.MEDIA_IS_AIRPLAYING,t)}get mediaAirplayUnavailable(){return ue(this,h.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(t){ce(this,h.MEDIA_AIRPLAY_UNAVAILABLE,t)}handleClick(){let t=new _.CustomEvent(N.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(t)}}_.customElements.get("media-airplay-button")||_.customElements.define("media-airplay-button",rg);let ng=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,sg=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,qh=W.createElement("template");qh.innerHTML=`
  <style>
    :host([aria-checked="true"]) slot[name=off] {
      display: none !important;
    }

    
    :host(:not([aria-checked="true"])) slot[name=on] {
      display: none !important;
    }

    :host([aria-checked="true"]) slot[name=tooltip-enable],
    :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="on">${ng}</slot>
    <slot name="off">${sg}</slot>
  </slot>
`;let og=`
  <slot name="tooltip-enable">${P("Enable captions")}</slot>
  <slot name="tooltip-disable">${P("Disable captions")}</slot>
`,Kh=e=>{e.setAttribute("aria-checked",Ih(e).toString())};class lg extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_SUBTITLES_LIST,h.MEDIA_SUBTITLES_SHOWING]}constructor(t={}){super({slotTemplate:qh,tooltipContent:og,...t}),this._captionsReady=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",P("closed captions")),Kh(this)}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_SUBTITLES_SHOWING&&Kh(this)}get mediaSubtitlesList(){return $h(this,h.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(t){Yh(this,h.MEDIA_SUBTITLES_LIST,t)}get mediaSubtitlesShowing(){return $h(this,h.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(t){Yh(this,h.MEDIA_SUBTITLES_SHOWING,t)}handleClick(){this.dispatchEvent(new _.CustomEvent(N.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}let $h=(e,t)=>{let i=e.getAttribute(t);return i?jn(i):[]},Yh=(e,t,i)=>{if(!(i!=null&&i.length))return void e.removeAttribute(t);let a=wr(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};_.customElements.get("media-captions-button")||_.customElements.define("media-captions-button",lg);let Gh=W.createElement("template");Gh.innerHTML=`
  <style>
  :host([${h.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
    display: none !important;
  }

  
  :host(:not([${h.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
    display: none !important;
  }

  :host([${h.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
    :host(:not([${h.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
    <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
  </slot>
`;let dg=`
  <slot name="tooltip-enter">${P("Start casting")}</slot>
  <slot name="tooltip-exit">${P("Stop casting")}</slot>
`,jh=e=>{let t=e.mediaIsCasting?P("stop casting"):P("start casting");e.setAttribute("aria-label",t)};class ug extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_IS_CASTING,h.MEDIA_CAST_UNAVAILABLE]}constructor(t={}){super({slotTemplate:Gh,tooltipContent:dg,...t})}connectedCallback(){super.connectedCallback(),jh(this)}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_IS_CASTING&&jh(this)}get mediaIsCasting(){return Q(this,h.MEDIA_IS_CASTING)}set mediaIsCasting(t){Z(this,h.MEDIA_IS_CASTING,t)}get mediaCastUnavailable(){return ue(this,h.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(t){ce(this,h.MEDIA_CAST_UNAVAILABLE,t)}handleClick(){let t=this.mediaIsCasting?N.MEDIA_EXIT_CAST_REQUEST:N.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new _.CustomEvent(t,{composed:!0,bubbles:!0}))}}_.customElements.get("media-cast-button")||_.customElements.define("media-cast-button",ug);var Pl=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Oi=(e,t,i)=>(Pl(e,t,"read from private field"),i?i.call(e):t.get(e)),ei=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Ul=(e,t,i,a)=>(Pl(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),Ni=(e,t,i)=>(Pl(e,t,"access private method"),i);let Cr={OPEN:"open",ANCHOR:"anchor"};class Xn extends _.HTMLElement{constructor(){super(),ei(this,ys),ei(this,Jl),ei(this,ed),ei(this,td),ei(this,id),ei(this,ad),ei(this,_s,!1),ei(this,Fr,null),ei(this,Bi,null),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}static get observedAttributes(){return[Cr.OPEN,Cr.ANCHOR]}get open(){return Q(this,Cr.OPEN)}set open(t){Z(this,Cr.OPEN,t)}handleEvent(t){switch(t.type){case"invoke":Ni(this,td,jm).call(this,t);break;case"focusout":Ni(this,id,Qm).call(this,t);break;case"keydown":Ni(this,ad,Zm).call(this,t)}}connectedCallback(){Ni(this,ys,Xl).call(this),this.role||(this.role="dialog")}attributeChangedCallback(t,i,a){Ni(this,ys,Xl).call(this),t===Cr.OPEN&&a!==i&&(this.open?Ni(this,Jl,Ym).call(this):Ni(this,ed,Gm).call(this))}focus(){Ul(this,Fr,Rl());let t=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),i=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(t||i)return;let a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');a==null||a.focus()}get keysUsed(){return["Escape","Tab"]}}_s=new WeakMap,Fr=new WeakMap,Bi=new WeakMap,ys=new WeakSet,Xl=function(){if(!Oi(this,_s)&&(Ul(this,_s,!0),!this.shadowRoot)){this.attachShadow({mode:"open"});let e=(function(t){let i={};for(let a of t)i[a.name]=a.value;return i})(this.attributes);this.shadowRoot.innerHTML=`
        ${this.constructor.getTemplateHTML(e)}
      `,queueMicrotask(()=>{let{style:t}=Ae(this.shadowRoot,":host");t.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}},Jl=new WeakSet,Ym=function(){var e;(e=Oi(this,Bi))==null||e.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},ed=new WeakSet,Gm=function(){var e;(e=Oi(this,Bi))==null||e.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},td=new WeakSet,jm=function(e){Ul(this,Bi,e.relatedTarget),Xt(this,e.relatedTarget)||(this.open=!this.open)},id=new WeakSet,Qm=function(e){var t;!Xt(this,e.relatedTarget)&&((t=Oi(this,Fr))==null||t.focus(),Oi(this,Bi)&&Oi(this,Bi)!==e.relatedTarget&&this.open&&(this.open=!1))},ad=new WeakSet,Zm=function(e){var t,i,a,r,n;let{key:s,ctrlKey:o,altKey:l,metaKey:d}=e;o||l||d||this.keysUsed.includes(s)&&(e.preventDefault(),e.stopPropagation(),s==="Tab"?(e.shiftKey?(i=(t=this.previousElementSibling)==null?void 0:t.focus)==null||i.call(t):(r=(a=this.nextElementSibling)==null?void 0:a.focus)==null||r.call(a),this.blur()):s==="Escape"&&((n=Oi(this,Fr))==null||n.focus(),this.open=!1))},Xn.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(e)}
  `},Xn.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},_.customElements.get("media-chrome-dialog")||_.customElements.define("media-chrome-dialog",Xn);var Bl=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},pe=(e,t,i)=>(Bl(e,t,"read from private field"),i?i.call(e):t.get(e)),Pe=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},mi=(e,t,i,a)=>(Bl(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),mt=(e,t,i)=>(Bl(e,t,"access private method"),i);let Qh=W.createElement("template");Qh.innerHTML=`
  <style>
    :host {
      --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
      --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

      box-shadow: var(--_focus-visible-box-shadow, none);
      background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
      height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
      display: inline-flex;
      align-items: center;
      
      vertical-align: middle;
      box-sizing: border-box;
      position: relative;
      width: 100px;
      transition: background .15s linear;
      cursor: var(--media-cursor, pointer);
      pointer-events: auto;
      touch-action: none; 
    }

    
    input[type=range]:focus {
      outline: 0;
    }
    input[type=range]:focus::-webkit-slider-runnable-track {
      outline: 0;
    }

    :host(:hover) {
      background: var(--media-control-hover-background, rgb(50 50 70 / .7));
    }

    #leftgap {
      padding-left: var(--media-range-padding-left, var(--_media-range-padding));
    }

    #rightgap {
      padding-right: var(--media-range-padding-right, var(--_media-range-padding));
    }

    #startpoint,
    #endpoint {
      position: absolute;
    }

    #endpoint {
      right: 0;
    }

    #container {
      
      width: var(--media-range-track-width, 100%);
      transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
      min-width: 40px;
    }

    #range {
      
      display: var(--media-time-range-hover-display, block);
      bottom: var(--media-time-range-hover-bottom, -7px);
      height: var(--media-time-range-hover-height, max(100% + 7px, 25px));
      width: 100%;
      position: absolute;
      cursor: var(--media-cursor, pointer);

      -webkit-appearance: none; 
      -webkit-tap-highlight-color: transparent;
      background: transparent; 
      margin: 0;
      z-index: 1;
    }

    @media (hover: hover) {
      #range {
        bottom: var(--media-time-range-hover-bottom, -5px);
        height: var(--media-time-range-hover-height, max(100% + 5px, 20px));
      }
    }

    
    
    #range::-webkit-slider-thumb {
      -webkit-appearance: none;
      background: transparent;
      width: .1px;
      height: .1px;
    }

    
    #range::-moz-range-thumb {
      background: transparent;
      border: transparent;
      width: .1px;
      height: .1px;
    }

    #appearance {
      height: var(--media-range-track-height, 4px);
      display: flex;
      flex-direction: column;
      justify-content: center;
      width: 100%;
      position: absolute;
      
      will-change: transform;
    }

    #track {
      background: var(--media-range-track-background, rgb(255 255 255 / .2));
      border-radius: var(--media-range-track-border-radius, 1px);
      border: var(--media-range-track-border, none);
      outline: var(--media-range-track-outline);
      outline-offset: var(--media-range-track-outline-offset);
      backdrop-filter: var(--media-range-track-backdrop-filter);
      -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
      box-shadow: var(--media-range-track-box-shadow, none);
      position: absolute;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    #progress,
    #pointer {
      position: absolute;
      height: 100%;
      will-change: width;
    }

    #progress {
      background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
      transition: var(--media-range-track-transition);
    }

    #pointer {
      background: var(--media-range-track-pointer-background);
      border-right: var(--media-range-track-pointer-border-right);
      transition: visibility .25s, opacity .25s;
      visibility: hidden;
      opacity: 0;
    }

    @media (hover: hover) {
      :host(:hover) #pointer {
        transition: visibility .5s, opacity .5s;
        visibility: visible;
        opacity: 1;
      }
    }

    #thumb,
    ::slotted([slot=thumb]) {
      width: var(--media-range-thumb-width, 10px);
      height: var(--media-range-thumb-height, 10px);
      transition: var(--media-range-thumb-transition);
      transform: var(--media-range-thumb-transform, none);
      opacity: var(--media-range-thumb-opacity, 1);
      translate: -50%;
      position: absolute;
      left: 0;
      cursor: var(--media-cursor, pointer);
    }

    #thumb {
      border-radius: var(--media-range-thumb-border-radius, 10px);
      background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
      box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
      border: var(--media-range-thumb-border, none);
    }

    :host([disabled]) #thumb {
      background-color: #777;
    }

    .segments #appearance {
      height: var(--media-range-segment-hover-height, 7px);
    }

    #track {
      clip-path: url(#segments-clipping);
    }

    #segments {
      --segments-gap: var(--media-range-segments-gap, 2px);
      position: absolute;
      width: 100%;
      height: 100%;
    }

    #segments-clipping {
      transform: translateX(calc(var(--segments-gap) / 2));
    }

    #segments-clipping:empty {
      display: none;
    }

    #segments-clipping rect {
      height: var(--media-range-track-height, 4px);
      y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
      transition: var(--media-range-segment-transition, transform .1s ease-in-out);
      transform: var(--media-range-segment-transform, scaleY(1));
      transform-origin: center;
    }
  </style>
  <div id="leftgap"></div>
  <div id="container">
    <div id="startpoint"></div>
    <div id="endpoint"></div>
    <div id="appearance">
      <div id="track" part="track">
        <div id="pointer"></div>
        <div id="progress" part="progress"></div>
      </div>
      <slot name="thumb">
        <div id="thumb" part="thumb"></div>
      </slot>
      <svg id="segments"><clipPath id="segments-clipping"></clipPath></svg>
    </div>
    <input id="range" type="range" min="0" max="1" step="any" value="0">
  </div>
  <div id="rightgap"></div>
`;class Wl extends _.HTMLElement{constructor(){super(),Pe(this,rd),Pe(this,Cs),Pe(this,Ds),Pe(this,Ls),Pe(this,ld),Pe(this,dd),Pe(this,ud),Pe(this,cd),Pe(this,Lt,void 0),Pe(this,Ts,void 0),Pe(this,As,void 0),Pe(this,ks,void 0),Pe(this,vt,{}),Pe(this,ws,[]),Pe(this,Ss,()=>{if(this.range.matches(":focus-visible")){let{style:t}=Ae(this.shadowRoot,":host");t.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),Pe(this,Is,()=>{let{style:t}=Ae(this.shadowRoot,":host");t.removeProperty("--_focus-visible-box-shadow")}),Pe(this,Rs,()=>{let t=this.shadowRoot.querySelector("#segments-clipping");t&&t.parentNode.append(t)}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(Qh.content.cloneNode(!0))),this.container=this.shadowRoot.querySelector("#container"),mi(this,As,this.shadowRoot.querySelector("#startpoint")),mi(this,ks,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",z.MEDIA_CONTROLLER]}attributeChangedCallback(t,i,a){var r,n,s,o,l;t===z.MEDIA_CONTROLLER?(i&&((n=(r=pe(this,Lt))==null?void 0:r.unassociateElement)==null||n.call(r,this),mi(this,Lt,null)),a&&this.isConnected&&(mi(this,Lt,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=pe(this,Lt))==null?void 0:o.associateElement)==null||l.call(o,this))):(t==="disabled"||t==="aria-disabled"&&i!==a)&&(a==null?(this.range.removeAttribute(t),mt(this,Cs,nd).call(this)):(this.range.setAttribute(t,a),mt(this,Ds,sd).call(this)))}connectedCallback(){var t,i,a;let{style:r}=Ae(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),pe(this,vt).pointer=Ae(this.shadowRoot,"#pointer"),pe(this,vt).progress=Ae(this.shadowRoot,"#progress"),pe(this,vt).thumb=Ae(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),pe(this,vt).activeSegment=Ae(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let n=this.getAttribute(z.MEDIA_CONTROLLER);n&&(mi(this,Lt,(t=this.getRootNode())==null?void 0:t.getElementById(n)),(a=(i=pe(this,Lt))==null?void 0:i.associateElement)==null||a.call(i,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",pe(this,Ss)),this.shadowRoot.addEventListener("focusout",pe(this,Is)),mt(this,Cs,nd).call(this),ga(this.container,pe(this,Rs))}disconnectedCallback(){var t,i;mt(this,Ds,sd).call(this),(i=(t=pe(this,Lt))==null?void 0:t.unassociateElement)==null||i.call(t,this),mi(this,Lt,null),this.shadowRoot.removeEventListener("focusin",pe(this,Ss)),this.shadowRoot.removeEventListener("focusout",pe(this,Is)),fa(this.container,pe(this,Rs))}updatePointerBar(t){var i;(i=pe(this,vt).pointer)==null||i.style.setProperty("width",`${100*this.getPointerRatio(t)}%`)}updateBar(){var t,i;let a=100*this.range.valueAsNumber;(t=pe(this,vt).progress)==null||t.style.setProperty("width",`${a}%`),(i=pe(this,vt).thumb)==null||i.style.setProperty("left",`${a}%`)}updateSegments(t){let i=this.shadowRoot.querySelector("#segments-clipping");if(i.textContent="",this.container.classList.toggle("segments",!!(t!=null&&t.length)),!(t!=null&&t.length))return;let a=[...new Set([+this.range.min,...t.flatMap(n=>[n.start,n.end]),+this.range.max])];mi(this,ws,[...a]);let r=a.pop();for(let[n,s]of a.entries()){let[o,l]=[n===0,n===a.length-1],d=o?"calc(var(--segments-gap) / -1)":`${100*s}%`,u=l?r:a[n+1],c=`calc(${(u-s)*100}%${o||l?"":" - var(--segments-gap)"})`,m=W.createElementNS("http://www.w3.org/2000/svg","rect"),p=Ae(this.shadowRoot,`#segments-clipping rect:nth-child(${n+1})`);p.style.setProperty("x",d),p.style.setProperty("width",c),i.append(m)}}getPointerRatio(t){return(function(i,a,r,n){let s=n.x-r.x,o=n.y-r.y,l=s*s+o*o;return l===0?0:Math.max(0,Math.min(1,((i-r.x)*s+(a-r.y)*o)/l))})(t.clientX,t.clientY,pe(this,As).getBoundingClientRect(),pe(this,ks).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(t){switch(t.type){case"pointermove":mt(this,cd,tp).call(this,t);break;case"input":this.updateBar();break;case"pointerenter":mt(this,ld,Xm).call(this,t);break;case"pointerdown":mt(this,Ls,od).call(this,t);break;case"pointerup":mt(this,dd,Jm).call(this);break;case"pointerleave":mt(this,ud,ep).call(this)}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}Lt=new WeakMap,Ts=new WeakMap,As=new WeakMap,ks=new WeakMap,vt=new WeakMap,ws=new WeakMap,Ss=new WeakMap,Is=new WeakMap,Rs=new WeakMap,rd=new WeakSet,zm=function(e){let t=pe(this,vt).activeSegment;if(!t)return;let i=this.getPointerRatio(e),a=pe(this,ws).findIndex((n,s,o)=>{let l=o[s+1];return l!=null&&i>=n&&i<=l}),r=`#segments-clipping rect:nth-child(${a+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},Cs=new WeakSet,nd=function(){this.hasAttribute("disabled")||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},Ds=new WeakSet,sd=function(){var e,t;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),(e=_.window)==null||e.removeEventListener("pointerup",this),(t=_.window)==null||t.removeEventListener("pointermove",this)},Ls=new WeakSet,od=function(e){var t;mi(this,Ts,e.composedPath().includes(this.range)),(t=_.window)==null||t.addEventListener("pointerup",this)},ld=new WeakSet,Xm=function(e){var t;e.pointerType!=="mouse"&&mt(this,Ls,od).call(this,e),this.addEventListener("pointerleave",this),(t=_.window)==null||t.addEventListener("pointermove",this)},dd=new WeakSet,Jm=function(){var e;(e=_.window)==null||e.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},ud=new WeakSet,ep=function(){var e,t;this.removeEventListener("pointerleave",this),(e=_.window)==null||e.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),(t=pe(this,vt).activeSegment)==null||t.style.removeProperty("transform")},cd=new WeakSet,tp=function(e){this.toggleAttribute("dragging",e.buttons===1||e.pointerType!=="mouse"),this.updatePointerBar(e),mt(this,rd,zm).call(this,e),this.dragging&&(e.pointerType!=="mouse"||!pe(this,Ts))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))},_.customElements.get("media-chrome-range")||_.customElements.define("media-chrome-range",Wl);var Zh=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Jn=(e,t,i)=>(Zh(e,t,"read from private field"),i?i.call(e):t.get(e)),cg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},es=(e,t,i,a)=>(Zh(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let zh=W.createElement("template");zh.innerHTML=`
  <style>
    :host {
      
      box-sizing: border-box;
      display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
      color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
      --media-loading-indicator-icon-height: 44px;
    }

    ::slotted(media-time-range),
    ::slotted(media-volume-range) {
      min-height: 100%;
    }

    ::slotted(media-time-range),
    ::slotted(media-clip-selector) {
      flex-grow: 1;
    }

    ::slotted([role="menu"]) {
      position: absolute;
    }
  </style>

  <slot></slot>
`;class hg extends _.HTMLElement{constructor(){super(),cg(this,Mt,void 0),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(zh.content.cloneNode(!0)))}static get observedAttributes(){return[z.MEDIA_CONTROLLER]}attributeChangedCallback(t,i,a){var r,n,s,o,l;t===z.MEDIA_CONTROLLER&&(i&&((n=(r=Jn(this,Mt))==null?void 0:r.unassociateElement)==null||n.call(r,this),es(this,Mt,null)),a&&this.isConnected&&(es(this,Mt,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=Jn(this,Mt))==null?void 0:o.associateElement)==null||l.call(o,this)))}connectedCallback(){var t,i,a;let r=this.getAttribute(z.MEDIA_CONTROLLER);r&&(es(this,Mt,(t=this.getRootNode())==null?void 0:t.getElementById(r)),(a=(i=Jn(this,Mt))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var t,i;(i=(t=Jn(this,Mt))==null?void 0:t.unassociateElement)==null||i.call(t,this),es(this,Mt,null)}}Mt=new WeakMap,_.customElements.get("media-control-bar")||_.customElements.define("media-control-bar",hg);var Xh=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ts=(e,t,i)=>(Xh(e,t,"read from private field"),i?i.call(e):t.get(e)),mg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},is=(e,t,i,a)=>(Xh(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let Jh=W.createElement("template");Jh.innerHTML=`
  <style>
    :host {
      font: var(--media-font,
        var(--media-font-weight, normal)
        var(--media-font-size, 14px) /
        var(--media-text-content-height, var(--media-control-height, 24px))
        var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
      color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
      background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
      padding: var(--media-control-padding, 10px);
      display: inline-flex;
      justify-content: center;
      align-items: center;
      vertical-align: middle;
      box-sizing: border-box;
      text-align: center;
      pointer-events: auto;
    }

    
    :host(:focus-visible) {
      box-shadow: inset 0 0 0 2px rgb(27 127 204 / .9);
      outline: 0;
    }

    
    :host(:where(:focus)) {
      box-shadow: none;
      outline: 0;
    }
  </style>
  <slot></slot>
`;class Dr extends _.HTMLElement{constructor(){super(),mg(this,Ot,void 0),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(Jh.content.cloneNode(!0)))}static get observedAttributes(){return[z.MEDIA_CONTROLLER]}attributeChangedCallback(t,i,a){var r,n,s,o,l;t===z.MEDIA_CONTROLLER&&(i&&((n=(r=ts(this,Ot))==null?void 0:r.unassociateElement)==null||n.call(r,this),is(this,Ot,null)),a&&this.isConnected&&(is(this,Ot,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=ts(this,Ot))==null?void 0:o.associateElement)==null||l.call(o,this)))}connectedCallback(){var t,i,a;let{style:r}=Ae(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let n=this.getAttribute(z.MEDIA_CONTROLLER);n&&(is(this,Ot,(t=this.getRootNode())==null?void 0:t.getElementById(n)),(a=(i=ts(this,Ot))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var t,i;(i=(t=ts(this,Ot))==null?void 0:t.unassociateElement)==null||i.call(t,this),is(this,Ot,null)}}Ot=new WeakMap,_.customElements.get("media-text-display")||_.customElements.define("media-text-display",Dr);var em=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},tm=(e,t,i)=>(em(e,t,"read from private field"),i?i.call(e):t.get(e)),pg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},vg=(e,t,i,a)=>(em(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class Eg extends Dr{constructor(){super(),pg(this,qr,void 0),vg(this,qr,this.shadowRoot.querySelector("slot")),tm(this,qr).textContent=Di(0)}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_DURATION]}attributeChangedCallback(t,i,a){t===h.MEDIA_DURATION&&(tm(this,qr).textContent=Di(+a)),super.attributeChangedCallback(t,i,a)}get mediaDuration(){return de(this,h.MEDIA_DURATION)}set mediaDuration(t){ve(this,h.MEDIA_DURATION,t)}}qr=new WeakMap,_.customElements.get("media-duration-display")||_.customElements.define("media-duration-display",Eg);let bg={2:P("Network Error"),3:P("Decode Error"),4:P("Source Not Supported"),5:P("Encryption Error")},gg={2:P("A network error caused the media download to fail."),3:P("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:P("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:P("The media is encrypted and there are no keys to decrypt it.")},im=e=>{var t,i;return e.code===1?null:{title:(t=bg[e.code])!=null?t:`Error ${e.code}`,message:(i=gg[e.code])!=null?i:e.message}};var am=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},fg=(e,t,i)=>(am(e,t,"read from private field"),i?i.call(e):t.get(e)),_g=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},yg=(e,t,i,a)=>(am(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);function rm(e){var t;let{title:i,message:a}=(t=im(e))!=null?t:{},r="";return i&&(r+=`<slot name="error-${e.code}-title"><h3>${i}</h3></slot>`),a&&(r+=`<slot name="error-${e.code}-message"><p>${a}</p></slot>`),r}let nm=[h.MEDIA_ERROR_CODE,h.MEDIA_ERROR_MESSAGE];class Lr extends Xn{constructor(){super(...arguments),_g(this,Ms,null)}static get observedAttributes(){return[...super.observedAttributes,...nm]}formatErrorMessage(t){return this.constructor.formatErrorMessage(t)}attributeChangedCallback(t,i,a){var r;if(super.attributeChangedCallback(t,i,a),!nm.includes(t))return;let n=(r=this.mediaError)!=null?r:{code:this.mediaErrorCode,message:this.mediaErrorMessage};this.open=n.code&&im(n)!==null,this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(n))}get mediaError(){return fg(this,Ms)}set mediaError(t){yg(this,Ms,t)}get mediaErrorCode(){return de(this,"mediaerrorcode")}set mediaErrorCode(t){ve(this,"mediaerrorcode",t)}get mediaErrorMessage(){return ue(this,"mediaerrormessage")}set mediaErrorMessage(t){ce(this,"mediaerrormessage",t)}}Ms=new WeakMap,Lr.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${e.mediaerrorcode}" id="content">
      ${rm({code:+e.mediaerrorcode,message:e.mediaerrormessage})}
    </slot>
  `},Lr.formatErrorMessage=rm,_.customElements.get("media-error-dialog")||_.customElements.define("media-error-dialog",Lr);let Tg=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,Ag=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,sm=W.createElement("template");sm.innerHTML=`
  <style>
    :host([${h.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
      display: none !important;
    }

    
    :host(:not([${h.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
      display: none !important;
    }

    :host([${h.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
    :host(:not([${h.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="enter">${Tg}</slot>
    <slot name="exit">${Ag}</slot>
  </slot>
`;let kg=`
  <slot name="tooltip-enter">${P("Enter fullscreen mode")}</slot>
  <slot name="tooltip-exit">${P("Exit fullscreen mode")}</slot>
`,om=e=>{let t=e.mediaIsFullscreen?P("exit fullscreen mode"):P("enter fullscreen mode");e.setAttribute("aria-label",t)};class wg extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_IS_FULLSCREEN,h.MEDIA_FULLSCREEN_UNAVAILABLE]}constructor(t={}){super({slotTemplate:sm,tooltipContent:kg,...t})}connectedCallback(){super.connectedCallback(),om(this)}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_IS_FULLSCREEN&&om(this)}get mediaFullscreenUnavailable(){return ue(this,h.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(t){ce(this,h.MEDIA_FULLSCREEN_UNAVAILABLE,t)}get mediaIsFullscreen(){return Q(this,h.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(t){Z(this,h.MEDIA_IS_FULLSCREEN,t)}handleClick(){let t=this.mediaIsFullscreen?N.MEDIA_EXIT_FULLSCREEN_REQUEST:N.MEDIA_ENTER_FULLSCREEN_REQUEST;this.dispatchEvent(new _.CustomEvent(t,{composed:!0,bubbles:!0}))}}_.customElements.get("media-fullscreen-button")||_.customElements.define("media-fullscreen-button",wg);let{MEDIA_TIME_IS_LIVE:as,MEDIA_PAUSED:Mr}=h,{MEDIA_SEEK_TO_LIVE_REQUEST:Sg,MEDIA_PLAY_REQUEST:Ig}=N,lm=W.createElement("template");lm.innerHTML=`
  <style>
  :host { --media-tooltip-display: none; }
  
  slot[name=indicator] > *,
  :host ::slotted([slot=indicator]) {
    
    min-width: auto;
    fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
    color: var(--media-live-button-icon-color, rgb(140, 140, 140));
  }

  :host([${as}]:not([${Mr}])) slot[name=indicator] > *,
  :host([${as}]:not([${Mr}])) ::slotted([slot=indicator]) {
    fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
    color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
  }

  :host([${as}]:not([${Mr}])) {
    cursor: var(--media-cursor, not-allowed);
  }

  slot[name=text]{
    text-transform: uppercase;
  }

  </style>

  <slot name="indicator"><svg viewBox="0 0 6 12"><circle cx="3" cy="6" r="2"></circle></svg></slot>
  
  <slot name="spacer">&nbsp;</slot><slot name="text">${P("live")}</slot>
`;let dm=e=>{let t=e.mediaPaused||!e.mediaTimeIsLive,i=P(t?"seek to live":"playing live");e.setAttribute("aria-label",i),t?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled","true")};class Rg extends Ze{static get observedAttributes(){return[...super.observedAttributes,Mr,as]}constructor(t={}){super({slotTemplate:lm,...t})}connectedCallback(){dm(this),super.connectedCallback()}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),dm(this)}get mediaPaused(){return Q(this,h.MEDIA_PAUSED)}set mediaPaused(t){Z(this,h.MEDIA_PAUSED,t)}get mediaTimeIsLive(){return Q(this,h.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(t){Z(this,h.MEDIA_TIME_IS_LIVE,t)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new _.CustomEvent(Sg,{composed:!0,bubbles:!0})),this.hasAttribute(Mr)&&this.dispatchEvent(new _.CustomEvent(Ig,{composed:!0,bubbles:!0})))}}_.customElements.get("media-live-button")||_.customElements.define("media-live-button",Rg);var um=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Or=(e,t,i)=>(um(e,t,"read from private field"),i?i.call(e):t.get(e)),cm=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Nr=(e,t,i,a)=>(um(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let rs={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},hm=W.createElement("template"),Cg=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;hm.innerHTML=`
<style>
:host {
  display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
  vertical-align: middle;
  box-sizing: border-box;
  --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, 500ms);
}

#status {
  color: rgba(0,0,0,0);
  width: 0px;
  height: 0px;
}

:host slot[name=icon] > *,
:host ::slotted([slot=icon]) {
  opacity: var(--media-loading-indicator-opacity, 0);
  transition: opacity 0.15s;
}

:host([${h.MEDIA_LOADING}]:not([${h.MEDIA_PAUSED}])) slot[name=icon] > *,
:host([${h.MEDIA_LOADING}]:not([${h.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
  opacity: var(--media-loading-indicator-opacity, 1);
  transition: opacity 0.15s var(--_loading-indicator-delay);
}

:host #status {
  visibility: var(--media-loading-indicator-opacity, hidden);
  transition: visibility 0.15s;
}

:host([${h.MEDIA_LOADING}]:not([${h.MEDIA_PAUSED}])) #status {
  visibility: var(--media-loading-indicator-opacity, visible);
  transition: visibility 0.15s var(--_loading-indicator-delay);
}

svg, img, ::slotted(svg), ::slotted(img) {
  width: var(--media-loading-indicator-icon-width);
  height: var(--media-loading-indicator-icon-height, 100px);
  fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
  vertical-align: middle;
}
</style>

<slot name="icon">${Cg}</slot>
<div id="status" role="status" aria-live="polite">${P("media loading")}</div>
`;class Dg extends _.HTMLElement{constructor(){if(super(),cm(this,Nt,void 0),cm(this,Os,500),!this.shadowRoot){let t=this.attachShadow({mode:"open"}),i=hm.content.cloneNode(!0);t.appendChild(i)}}static get observedAttributes(){return[z.MEDIA_CONTROLLER,h.MEDIA_PAUSED,h.MEDIA_LOADING,rs.LOADING_DELAY]}attributeChangedCallback(t,i,a){var r,n,s,o,l;t===rs.LOADING_DELAY&&i!==a?this.loadingDelay=Number(a):t===z.MEDIA_CONTROLLER&&(i&&((n=(r=Or(this,Nt))==null?void 0:r.unassociateElement)==null||n.call(r,this),Nr(this,Nt,null)),a&&this.isConnected&&(Nr(this,Nt,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=Or(this,Nt))==null?void 0:o.associateElement)==null||l.call(o,this)))}connectedCallback(){var t,i,a;let r=this.getAttribute(z.MEDIA_CONTROLLER);r&&(Nr(this,Nt,(t=this.getRootNode())==null?void 0:t.getElementById(r)),(a=(i=Or(this,Nt))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var t,i;(i=(t=Or(this,Nt))==null?void 0:t.unassociateElement)==null||i.call(t,this),Nr(this,Nt,null)}get loadingDelay(){return Or(this,Os)}set loadingDelay(t){Nr(this,Os,t);let{style:i}=Ae(this.shadowRoot,":host");i.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${t}ms)`)}get mediaPaused(){return Q(this,h.MEDIA_PAUSED)}set mediaPaused(t){Z(this,h.MEDIA_PAUSED,t)}get mediaLoading(){return Q(this,h.MEDIA_LOADING)}set mediaLoading(t){Z(this,h.MEDIA_LOADING,t)}get mediaController(){return ue(this,z.MEDIA_CONTROLLER)}set mediaController(t){ce(this,z.MEDIA_CONTROLLER,t)}get noAutohide(){return Q(this,rs.NO_AUTOHIDE)}set noAutohide(t){Z(this,rs.NO_AUTOHIDE,t)}}Nt=new WeakMap,Os=new WeakMap,_.customElements.get("media-loading-indicator")||_.customElements.define("media-loading-indicator",Dg);let{MEDIA_VOLUME_LEVEL:xi}=h,Lg=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,mm=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,Mg=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,pm=W.createElement("template");pm.innerHTML=`
  <style>
  
  :host(:not([${xi}])) slot[name=icon] slot:not([name=high]), 
  :host([${xi}=high]) slot[name=icon] slot:not([name=high]) {
    display: none !important;
  }

  :host([${xi}=off]) slot[name=icon] slot:not([name=off]) {
    display: none !important;
  }

  :host([${xi}=low]) slot[name=icon] slot:not([name=low]) {
    display: none !important;
  }

  :host([${xi}=medium]) slot[name=icon] slot:not([name=medium]) {
    display: none !important;
  }

  :host(:not([${xi}=off])) slot[name=tooltip-unmute],
  :host([${xi}=off]) slot[name=tooltip-mute] {
    display: none;
  }
  </style>

  <slot name="icon">
    <slot name="off">${Lg}</slot>
    <slot name="low">${mm}</slot>
    <slot name="medium">${mm}</slot>
    <slot name="high">${Mg}</slot>
  </slot>
`;let Og=`
  <slot name="tooltip-mute">${P("Mute")}</slot>
  <slot name="tooltip-unmute">${P("Unmute")}</slot>
`,vm=e=>{let t=e.mediaVolumeLevel==="off"?P("unmute"):P("mute");e.setAttribute("aria-label",t)};class Ng extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_VOLUME_LEVEL]}constructor(t={}){super({slotTemplate:pm,tooltipContent:Og,...t})}connectedCallback(){vm(this),super.connectedCallback()}attributeChangedCallback(t,i,a){t===h.MEDIA_VOLUME_LEVEL&&vm(this),super.attributeChangedCallback(t,i,a)}get mediaVolumeLevel(){return ue(this,h.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(t){ce(this,h.MEDIA_VOLUME_LEVEL,t)}handleClick(){let t=this.mediaVolumeLevel==="off"?N.MEDIA_UNMUTE_REQUEST:N.MEDIA_MUTE_REQUEST;this.dispatchEvent(new _.CustomEvent(t,{composed:!0,bubbles:!0}))}}_.customElements.get("media-mute-button")||_.customElements.define("media-mute-button",Ng);let Em=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,bm=W.createElement("template");bm.innerHTML=`
  <style>
  :host([${h.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
    display: none !important;
  }

  
  :host(:not([${h.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
    display: none !important;
  }

  :host([${h.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
  :host(:not([${h.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
    display: none;
  }
  </style>

  <slot name="icon">
    <slot name="enter">${Em}</slot>
    <slot name="exit">${Em}</slot>
  </slot>
`;let xg=`
  <slot name="tooltip-enter">${P("Enter picture in picture mode")}</slot>
  <slot name="tooltip-exit">${P("Exit picture in picture mode")}</slot>
`,gm=e=>{let t=e.mediaIsPip?P("exit picture in picture mode"):P("enter picture in picture mode");e.setAttribute("aria-label",t)};class Pg extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_IS_PIP,h.MEDIA_PIP_UNAVAILABLE]}constructor(t={}){super({slotTemplate:bm,tooltipContent:xg,...t})}connectedCallback(){gm(this),super.connectedCallback()}attributeChangedCallback(t,i,a){t===h.MEDIA_IS_PIP&&gm(this),super.attributeChangedCallback(t,i,a)}get mediaPipUnavailable(){return ue(this,h.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(t){ce(this,h.MEDIA_PIP_UNAVAILABLE,t)}get mediaIsPip(){return Q(this,h.MEDIA_IS_PIP)}set mediaIsPip(t){Z(this,h.MEDIA_IS_PIP,t)}handleClick(){let t=this.mediaIsPip?N.MEDIA_EXIT_PIP_REQUEST:N.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new _.CustomEvent(t,{composed:!0,bubbles:!0}))}}_.customElements.get("media-pip-button")||_.customElements.define("media-pip-button",Pg);var Ug=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ns=(e,t,i)=>(Ug(e,t,"read from private field"),i?i.call(e):t.get(e)),Bg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)};let Hl={RATES:"rates"},fm=[1,1.2,1.5,1.7,2],_m=W.createElement("template");_m.innerHTML=`
  <style>
    :host {
      min-width: 5ch;
      padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
    }
  </style>
  <slot name="icon"></slot>
`;class Wg extends Ze{constructor(t={}){super({slotTemplate:_m,tooltipContent:P("Playback rate"),...t}),Bg(this,Oa,new Gn(this,Hl.RATES,{defaultValue:fm})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML="1x"}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PLAYBACK_RATE,Hl.RATES]}attributeChangedCallback(t,i,a){if(super.attributeChangedCallback(t,i,a),t===Hl.RATES&&(ns(this,Oa).value=a),t===h.MEDIA_PLAYBACK_RATE){let r=a?+a:Number.NaN,n=Number.isNaN(r)?1:r;this.container.innerHTML=`${n}x`,this.setAttribute("aria-label",P("Playback rate {playbackRate}",{playbackRate:n}))}}get rates(){return ns(this,Oa)}set rates(t){t?Array.isArray(t)&&(ns(this,Oa).value=t.join(" ")):ns(this,Oa).value=""}get mediaPlaybackRate(){return de(this,h.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(t){ve(this,h.MEDIA_PLAYBACK_RATE,t)}handleClick(){var t,i;let a=Array.from(this.rates.values(),s=>+s).sort((s,o)=>s-o),r=(i=(t=a.find(s=>s>this.mediaPlaybackRate))!=null?t:a[0])!=null?i:1,n=new _.CustomEvent(N.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r});this.dispatchEvent(n)}}Oa=new WeakMap,_.customElements.get("media-playback-rate-button")||_.customElements.define("media-playback-rate-button",Wg);let Hg=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,Vg=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,ym=W.createElement("template");ym.innerHTML=`
  <style>
    :host([${h.MEDIA_PAUSED}]) slot[name=pause],
    :host(:not([${h.MEDIA_PAUSED}])) slot[name=play] {
      display: none !important;
    }

    :host([${h.MEDIA_PAUSED}]) slot[name=tooltip-pause],
    :host(:not([${h.MEDIA_PAUSED}])) slot[name=tooltip-play] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="play">${Hg}</slot>
    <slot name="pause">${Vg}</slot>
  </slot>
`;let Fg=`
  <slot name="tooltip-play">${P("Play")}</slot>
  <slot name="tooltip-pause">${P("Pause")}</slot>
`,Tm=e=>{let t=e.mediaPaused?P("play"):P("pause");e.setAttribute("aria-label",t)};class qg extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PAUSED,h.MEDIA_ENDED]}constructor(t={}){super({slotTemplate:ym,tooltipContent:Fg,...t})}connectedCallback(){Tm(this),super.connectedCallback()}attributeChangedCallback(t,i,a){t===h.MEDIA_PAUSED&&Tm(this),super.attributeChangedCallback(t,i,a)}get mediaPaused(){return Q(this,h.MEDIA_PAUSED)}set mediaPaused(t){Z(this,h.MEDIA_PAUSED,t)}handleClick(){let t=this.mediaPaused?N.MEDIA_PLAY_REQUEST:N.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new _.CustomEvent(t,{composed:!0,bubbles:!0}))}}_.customElements.get("media-play-button")||_.customElements.define("media-play-button",qg);let St={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"},Am=W.createElement("template");Am.innerHTML=`
  <style>
    :host {
      pointer-events: none;
      display: var(--media-poster-image-display, inline-block);
      box-sizing: border-box;
    }

    img {
      max-width: 100%;
      max-height: 100%;
      min-width: 100%;
      min-height: 100%;
      background-repeat: no-repeat;
      background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
      background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
      object-fit: var(--media-object-fit, contain);
      object-position: var(--media-object-position, center);
    }
  </style>

  <img part="poster img" aria-hidden="true" id="image" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="/>
`;let Kg=e=>{e.style.removeProperty("background-image")},$g=(e,t)=>{e.style["background-image"]=`url('${t}')`};class Yg extends _.HTMLElement{static get observedAttributes(){return[St.PLACEHOLDER_SRC,St.SRC]}constructor(){super(),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(Am.content.cloneNode(!0))),this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(t,i,a){t===St.SRC&&(a==null?this.image.removeAttribute(St.SRC):this.image.setAttribute(St.SRC,a)),t===St.PLACEHOLDER_SRC&&(a==null?Kg(this.image):$g(this.image,a))}get placeholderSrc(){return ue(this,St.PLACEHOLDER_SRC)}set placeholderSrc(t){ce(this,St.SRC,t)}get src(){return ue(this,St.SRC)}set src(t){ce(this,St.SRC,t)}}_.customElements.get("media-poster-image")||_.customElements.define("media-poster-image",Yg);var km=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Gg=(e,t,i)=>(km(e,t,"read from private field"),i?i.call(e):t.get(e)),jg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Qg=(e,t,i,a)=>(km(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class Zg extends Dr{constructor(){super(),jg(this,Ns,void 0),Qg(this,Ns,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PREVIEW_CHAPTER]}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_PREVIEW_CHAPTER&&a!==i&&a!=null&&(Gg(this,Ns).textContent=a,a!==""?this.setAttribute("aria-valuetext",`chapter: ${a}`):this.removeAttribute("aria-valuetext"))}get mediaPreviewChapter(){return ue(this,h.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(t){ce(this,h.MEDIA_PREVIEW_CHAPTER,t)}}Ns=new WeakMap,_.customElements.get("media-preview-chapter-display")||_.customElements.define("media-preview-chapter-display",Zg);var wm=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},ss=(e,t,i)=>(wm(e,t,"read from private field"),i?i.call(e):t.get(e)),zg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},os=(e,t,i,a)=>(wm(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let Sm=W.createElement("template");Sm.innerHTML=`
  <style>
    :host {
      box-sizing: border-box;
      display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
      overflow: hidden;
    }

    img {
      display: none;
      position: relative;
    }
  </style>
  <img crossorigin loading="eager" decoding="async" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="/>
`;class Xg extends _.HTMLElement{constructor(){super(),zg(this,xt,void 0),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(Sm.content.cloneNode(!0)))}static get observedAttributes(){return[z.MEDIA_CONTROLLER,h.MEDIA_PREVIEW_IMAGE,h.MEDIA_PREVIEW_COORDS]}connectedCallback(){var t,i,a;let r=this.getAttribute(z.MEDIA_CONTROLLER);r&&(os(this,xt,(t=this.getRootNode())==null?void 0:t.getElementById(r)),(a=(i=ss(this,xt))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var t,i;(i=(t=ss(this,xt))==null?void 0:t.unassociateElement)==null||i.call(t,this),os(this,xt,null)}attributeChangedCallback(t,i,a){var r,n,s,o,l;[h.MEDIA_PREVIEW_IMAGE,h.MEDIA_PREVIEW_COORDS].includes(t)&&this.update(),t===z.MEDIA_CONTROLLER&&(i&&((n=(r=ss(this,xt))==null?void 0:r.unassociateElement)==null||n.call(r,this),os(this,xt,null)),a&&this.isConnected&&(os(this,xt,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(l=(o=ss(this,xt))==null?void 0:o.associateElement)==null||l.call(o,this)))}get mediaPreviewImage(){return ue(this,h.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(t){ce(this,h.MEDIA_PREVIEW_IMAGE,t)}get mediaPreviewCoords(){let t=this.getAttribute(h.MEDIA_PREVIEW_COORDS);if(t)return t.split(/\s+/).map(i=>+i)}set mediaPreviewCoords(t){if(!t)return void this.removeAttribute(h.MEDIA_PREVIEW_COORDS);this.setAttribute(h.MEDIA_PREVIEW_COORDS,t.join(" "))}update(){let t=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(t&&i))return;let[a,r,n,s]=t,o=i.split("#")[0],{maxWidth:l,maxHeight:d,minWidth:u,minHeight:c}=getComputedStyle(this),m=Math.min(parseInt(l)/n,parseInt(d)/s),p=Math.max(parseInt(u)/n,parseInt(c)/s),b=m<1,g=b?m:p>1?p:1,{style:E}=Ae(this.shadowRoot,":host"),v=Ae(this.shadowRoot,"img").style,T=this.shadowRoot.querySelector("img"),A=b?"min":"max";E.setProperty(`${A}-width`,"initial","important"),E.setProperty(`${A}-height`,"initial","important"),E.width=`${n*g}px`,E.height=`${s*g}px`;let k=()=>{v.width=`${this.imgWidth*g}px`,v.height=`${this.imgHeight*g}px`,v.display="block"};T.src!==o&&(T.onload=()=>{this.imgWidth=T.naturalWidth,this.imgHeight=T.naturalHeight,k()},T.src=o,k()),k(),v.transform=`translate(-${a*g}px, -${r*g}px)`}}xt=new WeakMap,_.customElements.get("media-preview-thumbnail")||_.customElements.define("media-preview-thumbnail",Xg);var Im=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Rm=(e,t,i)=>(Im(e,t,"read from private field"),i?i.call(e):t.get(e)),Jg=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ef=(e,t,i,a)=>(Im(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);class tf extends Dr{constructor(){super(),Jg(this,Kr,void 0),ef(this,Kr,this.shadowRoot.querySelector("slot")),Rm(this,Kr).textContent=Di(0)}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PREVIEW_TIME]}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_PREVIEW_TIME&&a!=null&&(Rm(this,Kr).textContent=Di(parseFloat(a)))}get mediaPreviewTime(){return de(this,h.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(t){ve(this,h.MEDIA_PREVIEW_TIME,t)}}Kr=new WeakMap,_.customElements.get("media-preview-time-display")||_.customElements.define("media-preview-time-display",tf);let Ta={SEEK_OFFSET:"seekoffset"},Cm=W.createElement("template");Cm.innerHTML=`
  <slot name="icon"><svg aria-hidden="true" viewBox="0 0 20 24"><defs><style>.text{font-size:8px;font-family:system-ui, sans-serif;font-weight:700;}</style></defs><text class="text value" transform="translate(2.18 19.87)">30</text><path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/></svg></slot>
`;class af extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_CURRENT_TIME,Ta.SEEK_OFFSET]}constructor(t={}){super({slotTemplate:Cm,tooltipContent:P("Seek backward"),...t})}connectedCallback(){this.seekOffset=de(this,Ta.SEEK_OFFSET,30),super.connectedCallback()}attributeChangedCallback(t,i,a){t===Ta.SEEK_OFFSET&&(this.seekOffset=de(this,Ta.SEEK_OFFSET,30)),super.attributeChangedCallback(t,i,a)}get seekOffset(){return de(this,Ta.SEEK_OFFSET,30)}set seekOffset(t){ve(this,Ta.SEEK_OFFSET,t),this.setAttribute("aria-label",P("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),ph(vh(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return de(this,h.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(t){ve(this,h.MEDIA_CURRENT_TIME,t)}handleClick(){let t=Math.max(this.mediaCurrentTime-this.seekOffset,0),i=new _.CustomEvent(N.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(i)}}_.customElements.get("media-seek-backward-button")||_.customElements.define("media-seek-backward-button",af);let Aa={SEEK_OFFSET:"seekoffset"},Dm=W.createElement("template");Dm.innerHTML=`
  <slot name="icon"><svg aria-hidden="true" viewBox="0 0 20 24"><defs><style>.text{font-size:8px;font-family:system-ui, sans-serif;font-weight:700;}</style></defs><text class="text value" transform="translate(8.9 19.87)">30</text><path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/></svg></slot>
`;class rf extends Ze{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_CURRENT_TIME,Aa.SEEK_OFFSET]}constructor(t={}){super({slotTemplate:Dm,tooltipContent:P("Seek forward"),...t})}connectedCallback(){this.seekOffset=de(this,Aa.SEEK_OFFSET,30),super.connectedCallback()}attributeChangedCallback(t,i,a){t===Aa.SEEK_OFFSET&&(this.seekOffset=de(this,Aa.SEEK_OFFSET,30)),super.attributeChangedCallback(t,i,a)}get seekOffset(){return de(this,Aa.SEEK_OFFSET,30)}set seekOffset(t){ve(this,Aa.SEEK_OFFSET,t),this.setAttribute("aria-label",P("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),ph(vh(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return de(this,h.MEDIA_CURRENT_TIME,0)}set mediaCurrentTime(t){ve(this,h.MEDIA_CURRENT_TIME,t)}handleClick(){let t=this.mediaCurrentTime+this.seekOffset,i=new _.CustomEvent(N.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(i)}}_.customElements.get("media-seek-forward-button")||_.customElements.define("media-seek-forward-button",rf);var Lm=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Vl=(e,t,i)=>(Lm(e,t,"read from private field"),i?i.call(e):t.get(e)),nf=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},sf=(e,t,i,a)=>(Lm(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let pt={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},Mm=[...Object.values(pt),h.MEDIA_CURRENT_TIME,h.MEDIA_DURATION,h.MEDIA_SEEKABLE],Om=["Enter"," "],of="&nbsp;/&nbsp;",Nm=(e,{timesSep:t=of}={})=>{var i,a;let r=e.hasAttribute(pt.REMAINING),n=e.hasAttribute(pt.SHOW_DURATION),s=(i=e.mediaCurrentTime)!=null?i:0,[,o]=(a=e.mediaSeekable)!=null?a:[],l=0;Number.isFinite(e.mediaDuration)?l=e.mediaDuration:Number.isFinite(o)&&(l=o);let d=Di(r?0-(l-s):s);return n?`${d}${t}${Di(l)}`:d},lf=e=>{var t;let i=e.mediaCurrentTime,[,a]=(t=e.mediaSeekable)!=null?t:[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(a)&&(r=a),i==null||r===null)return void e.setAttribute("aria-valuetext","video not loaded, unknown time.");let n=e.hasAttribute(pt.REMAINING),s=e.hasAttribute(pt.SHOW_DURATION),o=Tr(n?0-(r-i):i);if(!s)return void e.setAttribute("aria-valuetext",o);let l=Tr(r),d=`${o} of ${l}`;e.setAttribute("aria-valuetext",d)};class df extends Dr{constructor(){super(),nf(this,Na,void 0),sf(this,Na,this.shadowRoot.querySelector("slot")),Vl(this,Na).innerHTML=`${Nm(this)}`}static get observedAttributes(){return[...super.observedAttributes,...Mm,"disabled"]}connectedCallback(){let{style:t}=Ae(this.shadowRoot,":host(:hover:not([notoggle]))");t.setProperty("cursor","var(--media-cursor, pointer)"),t.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.hasAttribute("disabled")||this.enable(),this.setAttribute("role","progressbar"),this.setAttribute("aria-label",P("playback time"));let i=a=>{let{key:r}=a;if(!Om.includes(r))return void this.removeEventListener("keyup",i);this.toggleTimeDisplay()};this.addEventListener("keydown",a=>{let{metaKey:r,altKey:n,key:s}=a;if(r||n||!Om.includes(s))return void this.removeEventListener("keyup",i);this.addEventListener("keyup",i)}),this.addEventListener("click",this.toggleTimeDisplay),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),super.disconnectedCallback()}attributeChangedCallback(t,i,a){Mm.includes(t)?this.update():t==="disabled"&&a!==i&&(a==null?this.enable():this.disable()),super.attributeChangedCallback(t,i,a)}enable(){this.tabIndex=0}disable(){this.tabIndex=-1}get remaining(){return Q(this,pt.REMAINING)}set remaining(t){Z(this,pt.REMAINING,t)}get showDuration(){return Q(this,pt.SHOW_DURATION)}set showDuration(t){Z(this,pt.SHOW_DURATION,t)}get noToggle(){return Q(this,pt.NO_TOGGLE)}set noToggle(t){Z(this,pt.NO_TOGGLE,t)}get mediaDuration(){return de(this,h.MEDIA_DURATION)}set mediaDuration(t){ve(this,h.MEDIA_DURATION,t)}get mediaCurrentTime(){return de(this,h.MEDIA_CURRENT_TIME)}set mediaCurrentTime(t){ve(this,h.MEDIA_CURRENT_TIME,t)}get mediaSeekable(){let t=this.getAttribute(h.MEDIA_SEEKABLE);if(t)return t.split(":").map(i=>+i)}set mediaSeekable(t){if(t==null)return void this.removeAttribute(h.MEDIA_SEEKABLE);this.setAttribute(h.MEDIA_SEEKABLE,t.join(":"))}update(){let t=Nm(this);lf(this),t!==Vl(this,Na).innerHTML&&(Vl(this,Na).innerHTML=t)}}Na=new WeakMap,_.customElements.get("media-time-display")||_.customElements.define("media-time-display",df);var xm=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Me=(e,t,i)=>(xm(e,t,"read from private field"),i?i.call(e):t.get(e)),It=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ze=(e,t,i,a)=>(xm(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),uf=(e,t,i,a)=>({set _(r){ze(e,t,r,i)},get _(){return Me(e,t,a)}});class cf{constructor(t,i,a){It(this,xa,void 0),It(this,xs,void 0),It(this,Pa,void 0),It(this,$r,void 0),It(this,Ps,void 0),It(this,Us,void 0),It(this,Bs,void 0),It(this,Ua,void 0),It(this,Wi,0),It(this,Ws,(r=performance.now())=>{ze(this,Wi,requestAnimationFrame(Me(this,Ws))),ze(this,$r,performance.now()-Me(this,Pa));let n=1e3/this.fps;if(Me(this,$r)>n){ze(this,Pa,r-Me(this,$r)%n);let s=1e3/((r-Me(this,xs))/++uf(this,Ps)._),o=(r-Me(this,Us))/1e3/this.duration,l=Me(this,Bs)+o*this.playbackRate;l-Me(this,xa).valueAsNumber>0?ze(this,Ua,this.playbackRate/this.duration/s):(ze(this,Ua,.995*Me(this,Ua)),l=Me(this,xa).valueAsNumber+Me(this,Ua)),this.callback(l)}}),ze(this,xa,t),this.callback=i,this.fps=a}start(){Me(this,Wi)===0&&(ze(this,Pa,performance.now()),ze(this,xs,Me(this,Pa)),ze(this,Ps,0),Me(this,Ws).call(this))}stop(){Me(this,Wi)!==0&&(cancelAnimationFrame(Me(this,Wi)),ze(this,Wi,0))}update({start:t,duration:i,playbackRate:a}){let r=t-Me(this,xa).valueAsNumber,n=Math.abs(i-this.duration);(r>0||r<-.03||n>=.5)&&this.callback(t),ze(this,Bs,t),ze(this,Us,performance.now()),this.duration=i,this.playbackRate=a}}xa=new WeakMap,xs=new WeakMap,Pa=new WeakMap,$r=new WeakMap,Ps=new WeakMap,Us=new WeakMap,Bs=new WeakMap,Ua=new WeakMap,Wi=new WeakMap,Ws=new WeakMap;var Fl=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Ie=(e,t,i)=>(Fl(e,t,"read from private field"),i?i.call(e):t.get(e)),Oe=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Rt=(e,t,i,a)=>(Fl(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),We=(e,t,i)=>(Fl(e,t,"access private method"),i);let hf=e=>{let t=e.range,i=Tr(+Um(e)),a=Tr(+e.mediaSeekableEnd),r=i&&a?`${i} of ${a}`:"video not loaded, unknown time.";t.setAttribute("aria-valuetext",r)},Pm=W.createElement("template");Pm.innerHTML=`
  <style>
    :host {
      --media-box-border-radius: 4px;
      --media-box-padding-left: 10px;
      --media-box-padding-right: 10px;
      --media-preview-border-radius: var(--media-box-border-radius);
      --media-box-arrow-offset: var(--media-box-border-radius);
      --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
      --_preview-background: var(--media-preview-background, var(--_control-background));

      
      contain: layout;
    }

    #buffered {
      background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
      position: absolute;
      height: 100%;
      will-change: width;
    }

    #preview-rail,
    #current-rail {
      width: 100%;
      position: absolute;
      left: 0;
      bottom: 100%;
      pointer-events: none;
      will-change: transform;
    }

    [part~="box"] {
      width: min-content;
      
      position: absolute;
      bottom: 100%;
      flex-direction: column;
      align-items: center;
      transform: translateX(-50%);
    }

    [part~="current-box"] {
      display: var(--media-current-box-display, var(--media-box-display, flex));
      margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
      visibility: hidden;
    }

    [part~="preview-box"] {
      display: var(--media-preview-box-display, var(--media-box-display, flex));
      margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
      transition-property: var(--media-preview-transition-property, visibility, opacity);
      transition-duration: var(--media-preview-transition-duration-out, .25s);
      transition-delay: var(--media-preview-transition-delay-out, 0s);
      visibility: hidden;
      opacity: 0;
    }

    :host(:is([${h.MEDIA_PREVIEW_IMAGE}], [${h.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
      transition-duration: var(--media-preview-transition-duration-in, .5s);
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      visibility: visible;
      opacity: 1;
    }

    @media (hover: hover) {
      :host(:is([${h.MEDIA_PREVIEW_IMAGE}], [${h.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }
    }

    media-preview-thumbnail,
    ::slotted(media-preview-thumbnail) {
      visibility: hidden;
      
      transition: visibility 0s .25s;
      transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
      background: var(--media-preview-thumbnail-background, var(--_preview-background));
      box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
      max-width: var(--media-preview-thumbnail-max-width, 180px);
      max-height: var(--media-preview-thumbnail-max-height, 160px);
      min-width: var(--media-preview-thumbnail-min-width, 120px);
      min-height: var(--media-preview-thumbnail-min-height, 80px);
      border: var(--media-preview-thumbnail-border);
      border-radius: var(--media-preview-thumbnail-border-radius,
        var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
    }

    :host([${h.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
    :host([${h.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      visibility: visible;
    }

    @media (hover: hover) {
      :host([${h.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
      :host([${h.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      :host([${h.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }
    }

    media-preview-chapter-display,
    ::slotted(media-preview-chapter-display) {
      font-size: var(--media-font-size, 13px);
      line-height: 17px;
      min-width: 0;
      visibility: hidden;
      opacity: 0;
      transform: scaleX(0);
      transform-origin: left center;
      
      transition: opacity .25s, transform .25s, visibility 0s;
      transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
      background: var(--media-preview-chapter-background, var(--_preview-background));
      border-radius: var(--media-preview-chapter-border-radius,
        var(--media-preview-border-radius) var(--media-preview-border-radius)
        var(--media-preview-border-radius) var(--media-preview-border-radius));
      padding: var(--media-preview-chapter-padding, 3.5px 9px);
      margin: var(--media-preview-chapter-margin, 0 0 5px);
      text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
    }

    :host([${h.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
    :host([${h.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      border-radius: var(--media-preview-chapter-border-radius, 0);
      padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
      margin: var(--media-preview-chapter-margin, 0);
      opacity: 1;
      transform: scaleX(1);
      visibility: visible;
    }

    media-preview-chapter-display[${h.MEDIA_PREVIEW_CHAPTER}],
    ::slotted(media-preview-chapter-display[${h.MEDIA_PREVIEW_CHAPTER}]) {
      visibility: visible;
    }

    media-preview-chapter-display:not([aria-valuetext]),
    ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
      display: none;
    }

    media-preview-time-display,
    ::slotted(media-preview-time-display),
    media-time-display,
    ::slotted(media-time-display) {
      font-size: var(--media-font-size, 13px);
      line-height: 17px;
      min-width: 0;
      opacity: 0;
      transform: scaleX(0) translateX(min(
        max(calc(50% - var(--_box-width) / 2),
        calc(var(--_box-shift, 0))),
        calc(var(--_box-width) / 2 - 50%)
      ));
      transform-origin: left center;
      
      transition: opacity .25s, transform .25s;
      transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
      background: var(--media-preview-time-background, var(--_preview-background));
      border-radius: var(--media-preview-time-border-radius,
        var(--media-preview-border-radius) var(--media-preview-border-radius)
        var(--media-preview-border-radius) var(--media-preview-border-radius));
      padding: var(--media-preview-time-padding, 3.5px 9px);
      margin: var(--media-preview-time-margin, 0);
      text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
    }

    :host([${h.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
    :host([${h.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
      transition-delay: var(--media-preview-transition-delay-in, .25s);
      border-radius: var(--media-preview-time-border-radius,
        0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
      opacity: 1;
      transform: scaleX(1) translateX(min(
        max(calc(50% - var(--_box-width) / 2),
        calc(var(--_box-shift, 0))),
        calc(var(--_box-width) / 2 - 50%)
      ));
    }

    :host([${h.MEDIA_PREVIEW_TIME}]:hover) {
      --media-time-range-hover-display: block;
    }

    [part~="arrow"],
    ::slotted([part~="arrow"]) {
      display: var(--media-box-arrow-display, inline-block);
      transform: translateX(min(
        max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
        calc(var(--_box-shift, 0))),
        calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
      ));
      
      border-color: transparent;
      border-top-color: var(--media-box-arrow-background, var(--_control-background));
      border-width: var(--media-box-arrow-border-width,
        var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
      border-style: solid;
      justify-content: center;
      height: 0;
    }
  </style>
  <div id="preview-rail">
    <slot name="preview" part="box preview-box">
      <media-preview-thumbnail></media-preview-thumbnail>
      <media-preview-chapter-display></media-preview-chapter-display>
      <media-preview-time-display></media-preview-time-display>
      <slot name="preview-arrow"><div part="arrow"></div></slot>
    </slot>
  </div>
  <div id="current-rail">
    <slot name="current" part="box current-box">
      
    </slot>
  </div>
`;let ls=(e,t=e.mediaCurrentTime)=>{let i=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,a=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(a)?0:Math.max(0,Math.min((t-i)/(a-i),1))},Um=(e,t=e.range.valueAsNumber)=>{let i=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,a=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(a)?0:t*(a-i)+i};class mf extends Wl{constructor(){super(),Oe(this,Ha),Oe(this,hd),Oe(this,qs),Oe(this,Ks),Oe(this,$s),Oe(this,bd),Oe(this,Zr),Oe(this,gd),Oe(this,Ba,void 0),Oe(this,Hi,void 0),Oe(this,Hs,void 0),Oe(this,Yr,void 0),Oe(this,Vs,void 0),Oe(this,Fs,void 0),Oe(this,Gr,void 0),Oe(this,jr,void 0),Oe(this,Wa,void 0),Oe(this,md,i=>{this.dragging||(wl(i)&&(this.range.valueAsNumber=i),this.updateBar())}),this.container.appendChild(Pm.content.cloneNode(!0)),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),Rt(this,Hs,this.shadowRoot.querySelectorAll('[part~="box"]')),Rt(this,Vs,this.shadowRoot.querySelector('[part~="preview-box"]')),Rt(this,Fs,this.shadowRoot.querySelector('[part~="current-box"]'));let t=getComputedStyle(this);Rt(this,Gr,parseInt(t.getPropertyValue("--media-box-padding-left"))),Rt(this,jr,parseInt(t.getPropertyValue("--media-box-padding-right"))),Rt(this,Hi,new cf(this.range,Ie(this,md),60))}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PAUSED,h.MEDIA_DURATION,h.MEDIA_SEEKABLE,h.MEDIA_CURRENT_TIME,h.MEDIA_PREVIEW_IMAGE,h.MEDIA_PREVIEW_TIME,h.MEDIA_PREVIEW_CHAPTER,h.MEDIA_BUFFERED,h.MEDIA_PLAYBACK_RATE,h.MEDIA_LOADING,h.MEDIA_ENDED]}connectedCallback(){var t;super.connectedCallback(),this.range.setAttribute("aria-label",P("seek")),We(this,Ha,Qr).call(this),Rt(this,Ba,this.getRootNode()),(t=Ie(this,Ba))==null||t.addEventListener("transitionstart",this)}disconnectedCallback(){var t;super.disconnectedCallback(),We(this,Ha,Qr).call(this),(t=Ie(this,Ba))==null||t.removeEventListener("transitionstart",this),Rt(this,Ba,null)}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),i!=a&&(t===h.MEDIA_CURRENT_TIME||t===h.MEDIA_PAUSED||t===h.MEDIA_ENDED||t===h.MEDIA_LOADING||t===h.MEDIA_DURATION||t===h.MEDIA_SEEKABLE?(Ie(this,Hi).update({start:ls(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),We(this,Ha,Qr).call(this),hf(this)):t===h.MEDIA_BUFFERED&&this.updateBufferedBar(),(t===h.MEDIA_DURATION||t===h.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=Ie(this,Wa),this.updateBar()))}get mediaChaptersCues(){return Ie(this,Wa)}set mediaChaptersCues(t){var i;Rt(this,Wa,t),this.updateSegments((i=Ie(this,Wa))==null?void 0:i.map(a=>({start:ls(this,a.startTime),end:ls(this,a.endTime)})))}get mediaPaused(){return Q(this,h.MEDIA_PAUSED)}set mediaPaused(t){Z(this,h.MEDIA_PAUSED,t)}get mediaLoading(){return Q(this,h.MEDIA_LOADING)}set mediaLoading(t){Z(this,h.MEDIA_LOADING,t)}get mediaDuration(){return de(this,h.MEDIA_DURATION)}set mediaDuration(t){ve(this,h.MEDIA_DURATION,t)}get mediaCurrentTime(){return de(this,h.MEDIA_CURRENT_TIME)}set mediaCurrentTime(t){ve(this,h.MEDIA_CURRENT_TIME,t)}get mediaPlaybackRate(){return de(this,h.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(t){ve(this,h.MEDIA_PLAYBACK_RATE,t)}get mediaBuffered(){let t=this.getAttribute(h.MEDIA_BUFFERED);return t?t.split(" ").map(i=>i.split(":").map(a=>+a)):[]}set mediaBuffered(t){if(!t)return void this.removeAttribute(h.MEDIA_BUFFERED);let i=t.map(a=>a.join(":")).join(" ");this.setAttribute(h.MEDIA_BUFFERED,i)}get mediaSeekable(){let t=this.getAttribute(h.MEDIA_SEEKABLE);if(t)return t.split(":").map(i=>+i)}set mediaSeekable(t){if(t==null)return void this.removeAttribute(h.MEDIA_SEEKABLE);this.setAttribute(h.MEDIA_SEEKABLE,t.join(":"))}get mediaSeekableEnd(){var t;let[,i=this.mediaDuration]=(t=this.mediaSeekable)!=null?t:[];return i}get mediaSeekableStart(){var t;let[i=0]=(t=this.mediaSeekable)!=null?t:[];return i}get mediaPreviewImage(){return ue(this,h.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(t){ce(this,h.MEDIA_PREVIEW_IMAGE,t)}get mediaPreviewTime(){return de(this,h.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(t){ve(this,h.MEDIA_PREVIEW_TIME,t)}get mediaEnded(){return Q(this,h.MEDIA_ENDED)}set mediaEnded(t){Z(this,h.MEDIA_ENDED,t)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var t;let i,a=this.mediaBuffered;if(!a.length)return;if(this.mediaEnded)i=1;else{let n=this.mediaCurrentTime,[,s=this.mediaSeekableStart]=(t=a.find(([o,l])=>o<=n&&n<=l))!=null?t:[];i=ls(this,s)}let{style:r}=Ae(this.shadowRoot,"#buffered");r.setProperty("width",`${100*i}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let t=Ae(this.shadowRoot,"#current-rail"),i=Ae(this.shadowRoot,'[part~="current-box"]'),a=We(this,qs,pd).call(this,Ie(this,Fs)),r=We(this,Ks,vd).call(this,a,this.range.valueAsNumber),n=We(this,$s,Ed).call(this,a,this.range.valueAsNumber);t.style.transform=`translateX(${r})`,t.style.setProperty("--_range-width",`${a.range.width}`),i.style.setProperty("--_box-shift",`${n}`),i.style.setProperty("--_box-width",`${a.box.width}px`),i.style.setProperty("visibility","initial")}handleEvent(t){switch(super.handleEvent(t),t.type){case"input":We(this,gd,rp).call(this);break;case"pointermove":We(this,bd,ap).call(this,t);break;case"pointerup":case"pointerleave":We(this,Zr,Ys).call(this,null);break;case"transitionstart":Xt(t.target,this)&&setTimeout(()=>We(this,Ha,Qr).call(this),0)}}}Ba=new WeakMap,Hi=new WeakMap,Hs=new WeakMap,Yr=new WeakMap,Vs=new WeakMap,Fs=new WeakMap,Gr=new WeakMap,jr=new WeakMap,Wa=new WeakMap,Ha=new WeakSet,Qr=function(){We(this,hd,ip).call(this)?Ie(this,Hi).start():Ie(this,Hi).stop()},hd=new WeakSet,ip=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&Eh(this)},md=new WeakMap,qs=new WeakSet,pd=function(e){var t;let i=((t=this.getAttribute("bounds")?_a(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?t:this).getBoundingClientRect(),a=this.range.getBoundingClientRect(),r=e.offsetWidth,n=-(a.left-i.left-r/2),s=i.right-a.left-r/2;return{box:{width:r,min:n,max:s},bounds:i,range:a}},Ks=new WeakSet,vd=function(e,t){let i=`${100*t}%`,{width:a,min:r,max:n}=e.box;if(!a)return i;if(Number.isNaN(r)||(i=`max(${`calc(1 / var(--_range-width) * 100 * ${r}% + var(--media-box-padding-left))`}, ${i})`),!Number.isNaN(n)){let s=`calc(1 / var(--_range-width) * 100 * ${n}% - var(--media-box-padding-right))`;i=`min(${i}, ${s})`}return i},$s=new WeakSet,Ed=function(e,t){let{width:i,min:a,max:r}=e.box,n=t*e.range.width;if(n<a+Ie(this,Gr)){let s=e.range.left-e.bounds.left-Ie(this,Gr);return`${n-i/2+s}px`}if(n>r-Ie(this,jr)){let s=e.bounds.right-e.range.right-Ie(this,jr);return`${n+i/2-s-e.range.width}px`}return 0},bd=new WeakSet,ap=function(e){let t=[...Ie(this,Hs)].some(d=>e.composedPath().includes(d));if(!this.dragging&&(t||!e.composedPath().includes(this)))return void We(this,Zr,Ys).call(this,null);let i=this.mediaSeekableEnd;if(!i)return;let a=Ae(this.shadowRoot,"#preview-rail"),r=Ae(this.shadowRoot,'[part~="preview-box"]'),n=We(this,qs,pd).call(this,Ie(this,Vs)),s=(e.clientX-n.range.left)/n.range.width;s=Math.max(0,Math.min(1,s));let o=We(this,Ks,vd).call(this,n,s),l=We(this,$s,Ed).call(this,n,s);a.style.transform=`translateX(${o})`,a.style.setProperty("--_range-width",`${n.range.width}`),r.style.setProperty("--_box-shift",`${l}`),r.style.setProperty("--_box-width",`${n.box.width}px`),1>Math.abs(Math.round(Ie(this,Yr))-Math.round(s*i))&&s>.01&&s<.99||(Rt(this,Yr,s*i),We(this,Zr,Ys).call(this,Ie(this,Yr)))},Zr=new WeakSet,Ys=function(e){this.dispatchEvent(new _.CustomEvent(N.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},gd=new WeakSet,rp=function(){Ie(this,Hi).stop();let e=Um(this);this.dispatchEvent(new _.CustomEvent(N.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},_.customElements.get("media-time-range")||_.customElements.define("media-time-range",mf);let ka={PLACEMENT:"placement",BOUNDS:"bounds"},Bm=W.createElement("template");Bm.innerHTML=`
  <style>
    :host {
      --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
      --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
      --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
      --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
      --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
      position: relative;
      pointer-events: none;
      display: var(--media-tooltip-display, inline-flex);
      justify-content: center;
      align-items: center;
      box-sizing: border-box;
      z-index: var(--media-tooltip-z-index, 1);
      background: var(--_tooltip-background);
      color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
      font: var(--media-font,
        var(--media-font-weight, 400)
        var(--media-font-size, 13px) /
        var(--media-text-content-height, var(--media-control-height, 18px))
        var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
      padding: var(--media-tooltip-padding, .35em .7em);
      border: var(--media-tooltip-border, none);
      border-radius: var(--media-tooltip-border-radius, 5px);
      filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
      white-space: var(--media-tooltip-white-space, nowrap);
    }

    :host([hidden]) {
      display: none;
    }

    img, svg {
      display: inline-block;
    }

    #arrow {
      position: absolute;
      width: 0px;
      height: 0px;
      border-style: solid;
      display: var(--media-tooltip-arrow-display, block);
    }

    :host(:not([placement])),
    :host([placement="top"]) {
      position: absolute;
      bottom: calc(100% + var(--media-tooltip-distance, 12px));
      left: 50%;
      transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
    }
    :host(:not([placement])) #arrow,
    :host([placement="top"]) #arrow {
      top: 100%;
      left: 50%;
      border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
      border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
      transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
    }

    :host([placement="right"]) {
      position: absolute;
      left: calc(100% + var(--media-tooltip-distance, 12px));
      top: 50%;
      transform: translate(0, -50%);
    }
    :host([placement="right"]) #arrow {
      top: 50%;
      right: 100%;
      border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
      border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
      transform: translate(0, -50%);
    }

    :host([placement="bottom"]) {
      position: absolute;
      top: calc(100% + var(--media-tooltip-distance, 12px));
      left: 50%;
      transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
    }
    :host([placement="bottom"]) #arrow {
      bottom: 100%;
      left: 50%;
      border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
      border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
      transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
    }

    :host([placement="left"]) {
      position: absolute;
      right: calc(100% + var(--media-tooltip-distance, 12px));
      top: 50%;
      transform: translate(0, -50%);
    }
    :host([placement="left"]) #arrow {
      top: 50%;
      left: 100%;
      border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
      border-color: transparent transparent transparent var(--_tooltip-arrow-background);
      transform: translate(0, -50%);
    }
    
    :host([placement="none"]) #arrow {
      display: none;
    }

  </style>
  <slot></slot>
  <div id="arrow"></div>
`;class pf extends _.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var t;if(!Eh(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let i=this.placement;if(i==="left"||i==="right")return void this.style.removeProperty("--media-tooltip-offset-x");let a=getComputedStyle(this),r=(t=_a(this,"#"+this.bounds))!=null?t:at(this);if(!r)return;let{x:n,width:s}=r.getBoundingClientRect(),{x:o,width:l}=this.getBoundingClientRect(),d=a.getPropertyValue("--media-tooltip-offset-x"),u=d?parseFloat(d.replace("px","")):0,c=a.getPropertyValue("--media-tooltip-container-margin"),m=c?parseFloat(c.replace("px","")):0,p=o-n+u-m,b=o+l-(n+s)+u+m;return p<0?void this.style.setProperty("--media-tooltip-offset-x",`${p}px`):b>0?void this.style.setProperty("--media-tooltip-offset-x",`${b}px`):void this.style.removeProperty("--media-tooltip-offset-x")},this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(Bm.content.cloneNode(!0))),this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let t=this.placement;delete this.placement,this.placement=t}}static get observedAttributes(){return[ka.PLACEMENT,ka.BOUNDS]}get placement(){return ue(this,ka.PLACEMENT)}set placement(t){ce(this,ka.PLACEMENT,t)}get bounds(){return ue(this,ka.BOUNDS)}set bounds(t){ce(this,ka.BOUNDS,t)}}_.customElements.get("media-tooltip")||_.customElements.define("media-tooltip",pf);let vf=e=>e.mediaMuted?0:e.mediaVolume,Ef=e=>`${Math.round(100*e)}%`;class bf extends Wl{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_VOLUME,h.MEDIA_MUTED,h.MEDIA_VOLUME_UNAVAILABLE]}constructor(){super(),this.range.addEventListener("input",()=>{let t=this.range.value,i=new _.CustomEvent(N.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(i)})}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",P("volume"))}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),(t===h.MEDIA_VOLUME||t===h.MEDIA_MUTED)&&(this.range.valueAsNumber=vf(this),this.range.setAttribute("aria-valuetext",Ef(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return de(this,h.MEDIA_VOLUME,1)}set mediaVolume(t){ve(this,h.MEDIA_VOLUME,t)}get mediaMuted(){return Q(this,h.MEDIA_MUTED)}set mediaMuted(t){Z(this,h.MEDIA_MUTED,t)}get mediaVolumeUnavailable(){return ue(this,h.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(t){ce(this,h.MEDIA_VOLUME_UNAVAILABLE,t)}}_.customElements.get("media-volume-range")||_.customElements.define("media-volume-range",bf);var gf=Object.defineProperty,ff=Object.getPrototypeOf,_f=Reflect.get,Wm=e=>{throw TypeError(e)},yf=(e,t,i)=>t in e?gf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i,J=(e,t,i)=>yf(e,typeof t!="symbol"?t+"":t,i),ql=(e,t,i)=>t.has(e)||Wm("Cannot "+i),f=(e,t,i)=>(ql(e,t,"read from private field"),i?i.call(e):t.get(e)),q=(e,t,i)=>t.has(e)?Wm("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,i),B=(e,t,i,a)=>(ql(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),ae=(e,t,i)=>(ql(e,t,"access private method"),i),Kl=(e,t,i)=>_f(ff(e),i,t),ds=class{addEventListener(){}removeEventListener(){}dispatchEvent(e){return!0}};if(typeof DocumentFragment=="undefined"){class e extends ds{}globalThis.DocumentFragment=e}var Hm,Vm,qe,us,wa,xr,Sa,cs,$l,Fm,Pr,hs,Yl,qm,Gl,Km,Ur,ms,ps,jl,Ia,Br,Ra,Ca,vs,Pi,ti,pi,Ui,Wr,ne,Hr,Ct,Es,bs,Ql,Da,Vr,gs,Zl,Dt,La,vi,Ma,fs,zl,$m,_s,Fr,Bi,ys,Xl,Jl,Ym,ed,Gm,td,jm,id,Qm,ad,Zm,Lt,Ts,As,ks,vt,ws,Ss,Is,Rs,rd,zm,Cs,nd,Ds,sd,Ls,od,ld,Xm,dd,Jm,ud,ep,cd,tp,Mt,Ot,qr,Ms,Nt,Os,Oa,Ns,xt,Kr,Na,xa,xs,Pa,$r,Ps,Us,Bs,Ua,Wi,Ws,Ba,Hi,Hs,Yr,Vs,Fs,Gr,jr,Wa,Ha,Qr,hd,ip,md,qs,pd,Ks,vd,$s,Ed,bd,ap,Zr,Ys,gd,rp,Gs,fd=class extends ds{},Tf=class{constructor(e,t={}){q(this,Gs),B(this,Gs,t==null?void 0:t.detail)}get detail(){return f(this,Gs)}initCustomEvent(){}};Gs=new WeakMap;var np={document:{createElement:function(e,t){return new fd}},DocumentFragment,customElements:{get(e){},define(e,t,i){},getName:e=>null,upgrade(e){},whenDefined:e=>Promise.resolve(fd)},CustomEvent:Tf,EventTarget:ds,HTMLElement:fd,HTMLVideoElement:class extends ds{}},sp=typeof window=="undefined"||globalThis.customElements===void 0,_d=sp?np:globalThis;sp?np.document:globalThis.document;var op=(()=>{try{return"0.25.2"}catch{}return"UNKNOWN"})(),yd=["abort","canplay","canplaythrough","durationchange","emptied","encrypted","ended","error","loadeddata","loadedmetadata","loadstart","pause","play","playing","progress","ratechange","seeked","seeking","stalled","suspend","timeupdate","volumechange","waiting","waitingforkey","resize","enterpictureinpicture","leavepictureinpicture","webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"],lp=["autopictureinpicture","disablepictureinpicture","disableremoteplayback","autoplay","controls","controlslist","crossorigin","loop","muted","playsinline","poster","preload","src"];function Af(e){return`
    <style>
      :host {
        display: inline-flex;
        line-height: 0;
        flex-direction: column;
        justify-content: end;
      }

      audio {
        width: 100%;
      }
    </style>
    <slot name="media">
      <audio${up(e)}></audio>
    </slot>
    <slot></slot>
  `}function kf(e){return`
    <style>
      :host {
        display: inline-block;
        line-height: 0;
      }

      video {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, 50% 50%);
      }

      video::-webkit-media-text-track-container {
        transform: var(--media-webkit-text-track-transform);
        transition: var(--media-webkit-text-track-transition);
      }
    </style>
    <slot name="media">
      <video${up(e)}></video>
    </slot>
    <slot></slot>
  `}function dp(e,{tag:t,is:i}){var a,r,n,s,o,l,d,u,c,m,p,b,g,E,v,T,A;let k=(r=(a=globalThis.document)==null?void 0:a.createElement)==null?void 0:r.call(a,t,{is:i}),R=k?(function(w){let I=[];for(let C=Object.getPrototypeOf(w);C&&C!==HTMLElement.prototype;C=Object.getPrototypeOf(C)){let x=Object.getOwnPropertyNames(C);I.push(...x)}return I})(k):[];return n=class extends e{constructor(){super(...arguments),q(this,p),q(this,d,!1),q(this,u,null),q(this,c,new Map),q(this,m),J(this,"get"),J(this,"set"),J(this,"call")}static get observedAttributes(){var w,I,C;return ae(w=n,o,l).call(w),[...(C=(I=k==null?void 0:k.constructor)==null?void 0:I.observedAttributes)!=null?C:[],...lp]}get nativeEl(){var w,I,C,x,F;return ae(this,p,b).call(this),(F=(x=(I=(w=f(this,u))!=null?w:this.querySelector(":scope > [slot=media]"))!=null?I:this.querySelector(t))!=null?x:(C=this.shadowRoot)==null?void 0:C.querySelector(t))!=null?F:null}set nativeEl(w){B(this,u,w)}get defaultMuted(){return this.hasAttribute("muted")}set defaultMuted(w){this.toggleAttribute("muted",w)}get src(){return this.getAttribute("src")}set src(w){this.setAttribute("src",`${w}`)}get preload(){var w,I;return(I=this.getAttribute("preload"))!=null?I:(w=this.nativeEl)==null?void 0:w.preload}set preload(w){this.setAttribute("preload",`${w}`)}init(){var w;if(!this.shadowRoot){this.attachShadow({mode:"open"});let I=(function(C){let x={};for(let F of C)x[F.name]=F.value;return x})(this.attributes);i&&(I.is=i),t&&(I.part=t),this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(I)}for(let I of(this.nativeEl.muted=this.hasAttribute("muted"),R))ae(this,p,T).call(this,I);for(let I of(B(this,m,new MutationObserver(ae(this,p,E).bind(this))),this.shadowRoot.addEventListener("slotchange",this),ae(this,p,g).call(this),this.constructor.Events))(w=this.shadowRoot)==null||w.addEventListener(I,this,!0)}handleEvent(w){if(w.type==="slotchange")return void ae(this,p,g).call(this);w.target===this.nativeEl&&this.dispatchEvent(new CustomEvent(w.type,{detail:w.detail}))}attributeChangedCallback(w,I,C){ae(this,p,b).call(this),ae(this,p,A).call(this,w,I,C)}connectedCallback(){ae(this,p,b).call(this)}},s=new WeakMap,o=new WeakSet,l=function(){if(f(this,s))return;B(this,s,!0);let w=new Set(this.observedAttributes);for(let I of(w.delete("muted"),R))if(!(I in this.prototype))if(typeof k[I]=="function")this.prototype[I]=function(...C){return ae(this,p,b).call(this),(()=>{var x;if(this.call)return this.call(I,...C);let F=(x=this.nativeEl)==null?void 0:x[I];return F==null?void 0:F.apply(this.nativeEl,C)})()};else{let C={get(){var x,F,j;ae(this,p,b).call(this);let be=I.toLowerCase();if(w.has(be)){let Ue=this.getAttribute(be);return Ue!==null&&(Ue===""||Ue)}return(j=(x=this.get)==null?void 0:x.call(this,I))!=null?j:(F=this.nativeEl)==null?void 0:F[I]}};I!==I.toUpperCase()&&(C.set=function(x){ae(this,p,b).call(this);let F=I.toLowerCase();return w.has(F)?void(x===!0||x===!1||x==null?this.toggleAttribute(F,!!x):this.setAttribute(F,x)):this.set?void this.set(I,x):void(this.nativeEl&&(this.nativeEl[I]=x))}),Object.defineProperty(this.prototype,I,C)}},d=new WeakMap,u=new WeakMap,c=new WeakMap,m=new WeakMap,p=new WeakSet,b=function(){f(this,d)||(B(this,d,!0),this.init())},g=function(){var w;let I=new Map(f(this,c)),C=(w=this.shadowRoot)==null?void 0:w.querySelector("slot:not([name])");(C==null?void 0:C.assignedElements({flatten:!0}).filter(x=>["track","source"].includes(x.localName))).forEach(x=>{var F,j;I.delete(x);let be=f(this,c).get(x);be||(be=x.cloneNode(),f(this,c).set(x,be),(F=f(this,m))==null||F.observe(x,{attributes:!0})),(j=this.nativeEl)==null||j.append(be),ae(this,p,v).call(this,be)}),I.forEach((x,F)=>{x.remove(),f(this,c).delete(F)})},E=function(w){var I;for(let C of w)if(C.type==="attributes"){let{target:x,attributeName:F}=C,j=f(this,c).get(x);j&&F&&(j.setAttribute(F,(I=x.getAttribute(F))!=null?I:""),ae(this,p,v).call(this,j))}},v=function(w){w&&w.localName==="track"&&w.default&&(w.kind==="chapters"||w.kind==="metadata")&&w.track.mode==="disabled"&&(w.track.mode="hidden")},T=function(w){if(Object.prototype.hasOwnProperty.call(this,w)){let I=this[w];delete this[w],this[w]=I}},A=function(w,I,C){var x,F,j;["id","class"].includes(w)||!n.observedAttributes.includes(w)&&this.constructor.observedAttributes.includes(w)||(C===null?(x=this.nativeEl)==null||x.removeAttribute(w):((F=this.nativeEl)==null?void 0:F.getAttribute(w))!==C&&((j=this.nativeEl)==null||j.setAttribute(w,C)))},q(n,o),J(n,"getTemplateHTML",t.endsWith("audio")?Af:kf),J(n,"shadowRootOptions",{mode:"open"}),J(n,"Events",yd),q(n,s,!1),n}function up(e){let t="";for(let i in e){if(!lp.includes(i))continue;let a=e[i];a===""?t+=` ${i}`:t+=` ${i}="${a}"`}return t}var cp,hp,Td=dp((cp=globalThis.HTMLElement)!=null?cp:class{},{tag:"video"});dp((hp=globalThis.HTMLElement)!=null?hp:class{},{tag:"audio"});var Vi=new WeakMap,Ad=class extends Error{},wf=class extends Error{},Sf=["application/x-mpegURL","application/vnd.apple.mpegurl","audio/mpegurl"];function Ei(){var e,t;return(t=(e=globalThis.cast)==null?void 0:e.framework)==null?void 0:t.CastContext.getInstance()}function kd(){var e;return(e=Ei())==null?void 0:e.getCurrentSession()}function wd(){var e;return(e=kd())==null?void 0:e.getSessionObj().media[0]}function mp(e){return Ei().setOptions({...pp(),...e})}function pp(){return{receiverApplicationId:"CC1AD845",autoJoinPolicy:"origin_scoped",androidReceiverCompatible:!1,language:"en-US",resumeSavedSession:!0}}async function If(e){try{let t=(await fetch(e,{method:"HEAD"})).headers.get("Content-Type");return Sf.some(i=>t===i)}catch(t){return console.error("Error while trying to get the Content-Type of the manifest",t),!1}}async function Rf(e){try{let i=await(await fetch(e)).text(),a=i,r=(function(s){let o=s.split(`
`),l=[];for(let d=0;d<o.length;d++)if(o[d].trim().startsWith("#EXT-X-STREAM-INF")){let u=o[d+1]?o[d+1].trim():"";u&&!u.startsWith("#")&&l.push(u)}return l})(i);if(r.length>0){let s=new URL(r[0],e).toString();a=await(await fetch(s)).text()}var t=a.split(`
`).find(s=>!s.trim().startsWith("#")&&s.trim()!=="");if(!t)return;let n=t.match(/\.([a-zA-Z0-9]+)(?:\?.*)?$/);return n?n[1]:null}catch(i){console.error("Error while trying to parse the manifest playlist",i);return}}var Re,js=new(globalThis.WeakRef?class extends Set{add(e){super.add(new WeakRef(e))}forEach(e){super.forEach(t=>{let i=t.deref();i&&e(i)})}}:Set),bi=new WeakSet;(function(e){var t,i,a;(i=(t=globalThis.chrome)==null?void 0:t.cast)!=null&&i.isAvailable?(a=globalThis.cast)!=null&&a.framework?e():customElements.whenDefined("google-cast-button").then(e):globalThis.__onGCastApiAvailable=()=>{customElements.whenDefined("google-cast-button").then(e)}})(()=>{var e,t,i,a;if(!((t=(e=globalThis.chrome)==null?void 0:e.cast)!=null&&t.isAvailable))return void console.debug("chrome.cast.isAvailable",(a=(i=globalThis.chrome)==null?void 0:i.cast)==null?void 0:a.isAvailable);Re||(Re=cast.framework,Ei().addEventListener(Re.CastContextEventType.CAST_STATE_CHANGED,r=>{js.forEach(n=>{var s,o;return(o=(s=Vi.get(n)).onCastStateChanged)==null?void 0:o.call(s,r)})}),Ei().addEventListener(Re.CastContextEventType.SESSION_STATE_CHANGED,r=>{js.forEach(n=>{var s,o;return(o=(s=Vi.get(n)).onSessionStateChanged)==null?void 0:o.call(s,r)})}),js.forEach(r=>{var n,s;return(s=(n=Vi.get(r)).init)==null?void 0:s.call(n)}))});var ee,Qs,nt,gi,Va,Fa,Fi,Sd,Ne,qi,vp,Ep,Id,bp,Rd,gp,Cd,fp=0,Cf=class extends EventTarget{constructor(e){super(),q(this,Ne),q(this,ee),q(this,Qs),q(this,nt),q(this,gi),q(this,Va,"disconnected"),q(this,Fa,!1),q(this,Fi,new Set),q(this,Sd,new WeakMap),B(this,ee,e),js.add(this),Vi.set(this,{init:()=>ae(this,Ne,Rd).call(this),onCastStateChanged:()=>ae(this,Ne,Id).call(this),onSessionStateChanged:()=>ae(this,Ne,bp).call(this),getCastPlayer:()=>f(this,Ne,qi)}),ae(this,Ne,Rd).call(this)}get state(){return f(this,Va)}async watchAvailability(e){if(f(this,ee).disableRemotePlayback)throw new Ad("disableRemotePlayback attribute is present.");return f(this,Sd).set(e,++fp),f(this,Fi).add(e),queueMicrotask(()=>e(ae(this,Ne,Ep).call(this))),fp}async cancelWatchAvailability(e){if(f(this,ee).disableRemotePlayback)throw new Ad("disableRemotePlayback attribute is present.");e?f(this,Fi).delete(e):f(this,Fi).clear()}async prompt(){var e,t,i,a;if(f(this,ee).disableRemotePlayback)throw new Ad("disableRemotePlayback attribute is present.");if(!((t=(e=globalThis.chrome)==null?void 0:e.cast)!=null&&t.isAvailable))throw new wf("The RemotePlayback API is disabled on this platform.");let r=bi.has(f(this,ee));bi.add(f(this,ee)),mp(f(this,ee).castOptions),Object.entries(f(this,gi)).forEach(([n,s])=>{f(this,nt).controller.addEventListener(n,s)});try{await Ei().requestSession()}catch(n){if(r||bi.delete(f(this,ee)),n==="cancel")return;throw Error(n)}(a=(i=Vi.get(f(this,ee)))==null?void 0:i.loadOnPrompt)==null||a.call(i)}};ee=new WeakMap,Qs=new WeakMap,nt=new WeakMap,gi=new WeakMap,Va=new WeakMap,Fa=new WeakMap,Fi=new WeakMap,Sd=new WeakMap,Ne=new WeakSet,qi=function(){if(bi.has(f(this,ee)))return f(this,nt)},vp=function(){bi.has(f(this,ee))&&(Object.entries(f(this,gi)).forEach(([e,t])=>{f(this,nt).controller.removeEventListener(e,t)}),bi.delete(f(this,ee)),f(this,ee).muted=f(this,nt).isMuted,f(this,ee).currentTime=f(this,nt).savedPlayerState.currentTime,f(this,nt).savedPlayerState.isPaused===!1&&f(this,ee).play())},Ep=function(){var e;let t=(e=Ei())==null?void 0:e.getCastState();return t&&t!=="NO_DEVICES_AVAILABLE"},Id=function(){let e=Ei().getCastState();if(bi.has(f(this,ee))&&e==="CONNECTING"&&(B(this,Va,"connecting"),this.dispatchEvent(new Event("connecting"))),!f(this,Fa)&&e!=null&&e.includes("CONNECT"))for(let t of(B(this,Fa,!0),f(this,Fi)))t(!0);else if(f(this,Fa)&&(!e||e==="NO_DEVICES_AVAILABLE"))for(let t of(B(this,Fa,!1),f(this,Fi)))t(!1)},bp=async function(){var e,t;let{SESSION_RESUMED:i}=Re.SessionState;if(Ei().getSessionState()===i&&f(this,ee).castSrc===((e=wd())==null?void 0:e.media.contentId)){bi.add(f(this,ee)),Object.entries(f(this,gi)).forEach(([a,r])=>{f(this,nt).controller.addEventListener(a,r)});try{await(t=new chrome.cast.media.GetStatusRequest,new Promise((a,r)=>{wd().getStatus(t,a,r)}))}catch(a){console.error(a)}f(this,gi)[Re.RemotePlayerEventType.IS_PAUSED_CHANGED](),f(this,gi)[Re.RemotePlayerEventType.PLAYER_STATE_CHANGED]()}},Rd=function(){!Re||f(this,Qs)||(B(this,Qs,!0),mp(f(this,ee).castOptions),f(this,ee).textTracks.addEventListener("change",()=>ae(this,Ne,Cd).call(this)),ae(this,Ne,Id).call(this),B(this,nt,new Re.RemotePlayer),new Re.RemotePlayerController(f(this,nt)),B(this,gi,{[Re.RemotePlayerEventType.IS_CONNECTED_CHANGED]:({value:e})=>{e===!0?(B(this,Va,"connected"),this.dispatchEvent(new Event("connect"))):(ae(this,Ne,vp).call(this),B(this,Va,"disconnected"),this.dispatchEvent(new Event("disconnect")))},[Re.RemotePlayerEventType.DURATION_CHANGED]:()=>{f(this,ee).dispatchEvent(new Event("durationchange"))},[Re.RemotePlayerEventType.VOLUME_LEVEL_CHANGED]:()=>{f(this,ee).dispatchEvent(new Event("volumechange"))},[Re.RemotePlayerEventType.IS_MUTED_CHANGED]:()=>{f(this,ee).dispatchEvent(new Event("volumechange"))},[Re.RemotePlayerEventType.CURRENT_TIME_CHANGED]:()=>{var e;(e=f(this,Ne,qi))!=null&&e.isMediaLoaded&&f(this,ee).dispatchEvent(new Event("timeupdate"))},[Re.RemotePlayerEventType.VIDEO_INFO_CHANGED]:()=>{f(this,ee).dispatchEvent(new Event("resize"))},[Re.RemotePlayerEventType.IS_PAUSED_CHANGED]:()=>{f(this,ee).dispatchEvent(new Event(this.paused?"pause":"play"))},[Re.RemotePlayerEventType.PLAYER_STATE_CHANGED]:()=>{var e,t;((e=f(this,Ne,qi))==null?void 0:e.playerState)!==chrome.cast.media.PlayerState.PAUSED&&f(this,ee).dispatchEvent(new Event({[chrome.cast.media.PlayerState.PLAYING]:"playing",[chrome.cast.media.PlayerState.BUFFERING]:"waiting",[chrome.cast.media.PlayerState.IDLE]:"emptied"}[(t=f(this,Ne,qi))==null?void 0:t.playerState]))},[Re.RemotePlayerEventType.IS_MEDIA_LOADED_CHANGED]:async()=>{var e;(e=f(this,Ne,qi))!=null&&e.isMediaLoaded&&(await Promise.resolve(),ae(this,Ne,gp).call(this))}}))},gp=function(){ae(this,Ne,Cd).call(this)},Cd=async function(){var e,t,i,a,r;let n;if(!f(this,Ne,qi))return;let s=((t=(e=f(this,nt).mediaInfo)==null?void 0:e.tracks)!=null?t:[]).filter(({type:p})=>p===chrome.cast.media.TrackType.TEXT),o=[...f(this,ee).textTracks].filter(({kind:p})=>p==="subtitles"||p==="captions"),l=s.map(({language:p,name:b,trackId:g})=>{var E;let{mode:v}=(E=o.find(T=>T.language===p&&T.label===b))!=null?E:{};return!!v&&{mode:v,trackId:g}}).filter(Boolean),d=l.filter(({mode:p})=>p!=="showing").map(({trackId:p})=>p),u=l.find(({mode:p})=>p==="showing"),c=(r=(a=(i=kd())==null?void 0:i.getSessionObj().media[0])==null?void 0:a.activeTrackIds)!=null?r:[],m=c;if(c.length&&(m=m.filter(p=>!d.includes(p))),u!=null&&u.trackId&&(m=[...m,u.trackId]),m=[...new Set(m)],n=m,!(c.length===n.length&&c.every(p=>n.includes(p))))try{let p=new chrome.cast.media.EditTracksInfoRequest(m);await new Promise((b,g)=>{wd().editTracksInfo(p,b,g)})}catch(p){console.error(p)}};var Df=e=>{var t,i,a,r,n,s,o,l,d;return i=class extends e{constructor(){super(...arguments),q(this,o),q(this,a,{paused:!1}),q(this,r,pp()),q(this,n),q(this,s)}get remote(){return f(this,s)?f(this,s):globalThis.chrome?(this.disableRemotePlayback||(function(){var u;let c="https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";if((u=globalThis.chrome)!=null&&u.cast||document.querySelector(`script[src="${c}"]`))return;let m=document.createElement("script");m.src=c,document.head.append(m)})(),Vi.set(this,{loadOnPrompt:()=>ae(this,o,d).call(this)}),B(this,s,new Cf(this))):super.remote}attributeChangedCallback(u,c,m){if(super.attributeChangedCallback(u,c,m),u==="cast-receiver"&&m){f(this,r).receiverApplicationId=m;return}if(f(this,o,l))switch(u){case"cast-stream-type":case"cast-src":this.load()}}async load(){var u,c;if(!f(this,o,l))return super.load();let m=new chrome.cast.media.MediaInfo(this.castSrc,this.castContentType);m.customData=this.castCustomData;let p=[...this.querySelectorAll("track")].filter(({kind:v,src:T})=>T&&(v==="subtitles"||v==="captions")),b=[],g=0;if(p.length&&(m.tracks=p.map(v=>{let T=++g;b.length===0&&v.track.mode==="showing"&&b.push(T);let A=new chrome.cast.media.Track(T,chrome.cast.media.TrackType.TEXT);return A.trackContentId=v.src,A.trackContentType="text/vtt",A.subtype=v.kind==="captions"?chrome.cast.media.TextTrackType.CAPTIONS:chrome.cast.media.TextTrackType.SUBTITLES,A.name=v.label,A.language=v.srclang,A})),this.castStreamType==="live"?m.streamType=chrome.cast.media.StreamType.LIVE:m.streamType=chrome.cast.media.StreamType.BUFFERED,m.metadata=new chrome.cast.media.GenericMediaMetadata,m.metadata.title=this.title,m.metadata.images=[{url:this.poster}],If(this.castSrc)){let v=await Rf(this.castSrc);(v!=null&&v.includes("m4s")||v!=null&&v.includes("mp4"))&&(m.hlsSegmentFormat=chrome.cast.media.HlsSegmentFormat.FMP4,m.hlsVideoSegmentFormat=chrome.cast.media.HlsVideoSegmentFormat.FMP4)}let E=new chrome.cast.media.LoadRequest(m);E.currentTime=(u=super.currentTime)!=null?u:0,E.autoplay=!f(this,a).paused,E.activeTrackIds=b,await((c=kd())==null?void 0:c.loadMedia(E)),this.dispatchEvent(new Event("volumechange"))}play(){var u;if(f(this,o,l)){f(this,o,l).isPaused&&((u=f(this,o,l).controller)==null||u.playOrPause());return}return super.play()}pause(){var u;if(f(this,o,l)){f(this,o,l).isPaused||(u=f(this,o,l).controller)==null||u.playOrPause();return}super.pause()}get castOptions(){return f(this,r)}get castReceiver(){var u;return(u=this.getAttribute("cast-receiver"))!=null?u:void 0}set castReceiver(u){this.castReceiver!=u&&this.setAttribute("cast-receiver",`${u}`)}get castSrc(){var u,c,m;return(m=(c=this.getAttribute("cast-src"))!=null?c:(u=this.querySelector("source"))==null?void 0:u.src)!=null?m:this.currentSrc}set castSrc(u){this.castSrc!=u&&this.setAttribute("cast-src",`${u}`)}get castContentType(){var u;return(u=this.getAttribute("cast-content-type"))!=null?u:void 0}set castContentType(u){this.setAttribute("cast-content-type",`${u}`)}get castStreamType(){var u,c;return(c=(u=this.getAttribute("cast-stream-type"))!=null?u:this.streamType)!=null?c:void 0}set castStreamType(u){this.setAttribute("cast-stream-type",`${u}`)}get castCustomData(){return f(this,n)}set castCustomData(u){let c=typeof u;if(!["object","undefined"].includes(c))return void console.error(`castCustomData must be nullish or an object but value was of type ${c}`);B(this,n,u)}get readyState(){if(f(this,o,l))switch(f(this,o,l).playerState){case chrome.cast.media.PlayerState.IDLE:return 0;case chrome.cast.media.PlayerState.BUFFERING:return 2;default:return 3}return super.readyState}get paused(){return f(this,o,l)?f(this,o,l).isPaused:super.paused}get muted(){var u;return f(this,o,l)?(u=f(this,o,l))==null?void 0:u.isMuted:super.muted}set muted(u){var c;if(f(this,o,l)){(u&&!f(this,o,l).isMuted||!u&&f(this,o,l).isMuted)&&((c=f(this,o,l).controller)==null||c.muteOrUnmute());return}super.muted=u}get volume(){var u,c;return f(this,o,l)?(c=(u=f(this,o,l))==null?void 0:u.volumeLevel)!=null?c:1:super.volume}set volume(u){var c;if(f(this,o,l)){f(this,o,l).volumeLevel=+u,(c=f(this,o,l).controller)==null||c.setVolumeLevel();return}super.volume=u}get duration(){var u,c,m;return f(this,o,l)&&(u=f(this,o,l))!=null&&u.isMediaLoaded?(m=(c=f(this,o,l))==null?void 0:c.duration)!=null?m:NaN:super.duration}get currentTime(){var u,c,m;return f(this,o,l)&&(u=f(this,o,l))!=null&&u.isMediaLoaded?(m=(c=f(this,o,l))==null?void 0:c.currentTime)!=null?m:0:super.currentTime}set currentTime(u){var c;if(f(this,o,l)){f(this,o,l).currentTime=u,(c=f(this,o,l).controller)==null||c.seek();return}super.currentTime=u}},a=new WeakMap,r=new WeakMap,n=new WeakMap,s=new WeakMap,o=new WeakSet,l=function(){var u,c;return(c=(u=Vi.get(this.remote))==null?void 0:u.getCastPlayer)==null?void 0:c.call(u)},d=async function(){f(this,a).paused=Kl(i.prototype,this,"paused"),Kl(i.prototype,this,"pause").call(this),this.muted=Kl(i.prototype,this,"muted");try{await this.load()}catch(u){console.error(u)}},J(i,"observedAttributes",[...(t=e.observedAttributes)!=null?t:[],"cast-src","cast-content-type","cast-stream-type","cast-receiver"]),i},Zs=class extends Event{constructor(e,t){super(e),J(this,"track"),this.track=t.track}},Dd=new WeakMap;function O(e){var t,i,a;let r;return(t=Dd.get(e))!=null?t:(i=e,a={},(r=Dd.get(i))||Dd.set(i,r={}),Object.assign(r,a))}function Ld(e,t){let i=e.videoTracks;O(t).media=e,O(t).renditionSet||(O(t).renditionSet=new Set);let a=O(i).trackSet;a.add(t);let r=a.size-1;r in Od.prototype||Object.defineProperty(Od.prototype,r,{get(){return[...O(this).trackSet][r]}}),queueMicrotask(()=>{i.dispatchEvent(new Zs("addtrack",{track:t}))})}function Md(e){var t;let i=(t=O(e).media)==null?void 0:t.videoTracks;i&&(O(i).trackSet.delete(e),queueMicrotask(()=>{i.dispatchEvent(new Zs("removetrack",{track:e}))}))}var Ki,$i,Yi,qa,zr,Od=class extends EventTarget{constructor(){super(),q(this,qa),q(this,Ki),q(this,$i),q(this,Yi),O(this).trackSet=new Set}[Symbol.iterator](){return f(this,qa,zr).values()}get length(){return f(this,qa,zr).size}getTrackById(e){var t;return(t=[...f(this,qa,zr)].find(i=>i.id===e))!=null?t:null}get selectedIndex(){return[...f(this,qa,zr)].findIndex(e=>e.selected)}get onaddtrack(){return f(this,Ki)}set onaddtrack(e){f(this,Ki)&&(this.removeEventListener("addtrack",f(this,Ki)),B(this,Ki,void 0)),typeof e=="function"&&(B(this,Ki,e),this.addEventListener("addtrack",e))}get onremovetrack(){return f(this,$i)}set onremovetrack(e){f(this,$i)&&(this.removeEventListener("removetrack",f(this,$i)),B(this,$i,void 0)),typeof e=="function"&&(B(this,$i,e),this.addEventListener("removetrack",e))}get onchange(){return f(this,Yi)}set onchange(e){f(this,Yi)&&(this.removeEventListener("change",f(this,Yi)),B(this,Yi,void 0)),typeof e=="function"&&(B(this,Yi,e),this.addEventListener("change",e))}};Ki=new WeakMap,$i=new WeakMap,Yi=new WeakMap,qa=new WeakSet,zr=function(){return O(this).trackSet};var zs=class extends Event{constructor(e,t){super(e),J(this,"rendition"),this.rendition=t.rendition}};function Ka(e){return[...O(e).media.videoTracks].filter(t=>t.selected).flatMap(t=>[...O(t).renditionSet])}var Gi,ji,Qi,Nd=class extends EventTarget{constructor(){super(...arguments),q(this,Gi),q(this,ji),q(this,Qi)}[Symbol.iterator](){return Ka(this).values()}get length(){return Ka(this).length}getRenditionById(e){var t;return(t=Ka(this).find(i=>`${i.id}`==`${e}`))!=null?t:null}get selectedIndex(){return Ka(this).findIndex(e=>e.selected)}set selectedIndex(e){for(let[t,i]of Ka(this).entries())i.selected=t===e}get onaddrendition(){return f(this,Gi)}set onaddrendition(e){f(this,Gi)&&(this.removeEventListener("addrendition",f(this,Gi)),B(this,Gi,void 0)),typeof e=="function"&&(B(this,Gi,e),this.addEventListener("addrendition",e))}get onremoverendition(){return f(this,ji)}set onremoverendition(e){f(this,ji)&&(this.removeEventListener("removerendition",f(this,ji)),B(this,ji,void 0)),typeof e=="function"&&(B(this,ji,e),this.addEventListener("removerendition",e))}get onchange(){return f(this,Qi)}set onchange(e){f(this,Qi)&&(this.removeEventListener("change",f(this,Qi)),B(this,Qi,void 0)),typeof e=="function"&&(B(this,Qi,e),this.addEventListener("change",e))}};Gi=new WeakMap,ji=new WeakMap,Qi=new WeakMap;var Xr,Lf=class{constructor(){J(this,"src"),J(this,"id"),J(this,"width"),J(this,"height"),J(this,"bitrate"),J(this,"frameRate"),J(this,"codec"),q(this,Xr,!1)}get selected(){return f(this,Xr)}set selected(e){var t;let i;f(this,Xr)!==e&&(B(this,Xr,e),t=this,(i=O(t).media.videoRenditions)&&!O(i).changeRequested&&(O(i).changeRequested=!0,queueMicrotask(()=>{delete O(i).changeRequested,O(t).track.selected&&i.dispatchEvent(new Event("change"))})))}};Xr=new WeakMap;var Jr,_p=class{constructor(){J(this,"id"),J(this,"kind"),J(this,"label",""),J(this,"language",""),J(this,"sourceBuffer"),q(this,Jr,!1)}addRendition(e,t,i,a,r,n){var s;let o,l,d,u=new Lf;return u.src=e,u.width=t,u.height=i,u.frameRate=n,u.bitrate=r,u.codec=a,s=this,o=O(s).media.videoRenditions,O(u).media=O(s).media,O(u).track=s,(l=O(s).renditionSet).add(u),(d=l.size-1)in Nd.prototype||Object.defineProperty(Nd.prototype,d,{get(){return Ka(this)[d]}}),queueMicrotask(()=>{s.selected&&o.dispatchEvent(new zs("addrendition",{rendition:u}))}),u}removeRendition(e){let t,i;t=O(e).media.videoRenditions,i=O(e).track,O(i).renditionSet.delete(e),queueMicrotask(()=>{O(e).track.selected&&t.dispatchEvent(new zs("removerendition",{rendition:e}))})}get selected(){return f(this,Jr)}set selected(e){f(this,Jr)!==e&&(B(this,Jr,e),e===!0&&(function(t){var i;let a=(i=O(t).media.videoTracks)!=null?i:[],r=!1;for(let n of a)n!==t&&(n.selected=!1,r=!0);if(r){if(O(a).changeRequested)return;O(a).changeRequested=!0,queueMicrotask(()=>{delete O(a).changeRequested,a.dispatchEvent(new Event("change"))})}})(this))}};function $a(e){return[...O(e).media.audioTracks].filter(t=>t.enabled).flatMap(t=>[...O(t).renditionSet])}Jr=new WeakMap;var Zi,zi,Xi,xd=class extends EventTarget{constructor(){super(...arguments),q(this,Zi),q(this,zi),q(this,Xi)}[Symbol.iterator](){return $a(this).values()}get length(){return $a(this).length}getRenditionById(e){var t;return(t=$a(this).find(i=>`${i.id}`==`${e}`))!=null?t:null}get selectedIndex(){return $a(this).findIndex(e=>e.selected)}set selectedIndex(e){for(let[t,i]of $a(this).entries())i.selected=t===e}get onaddrendition(){return f(this,Zi)}set onaddrendition(e){f(this,Zi)&&(this.removeEventListener("addrendition",f(this,Zi)),B(this,Zi,void 0)),typeof e=="function"&&(B(this,Zi,e),this.addEventListener("addrendition",e))}get onremoverendition(){return f(this,zi)}set onremoverendition(e){f(this,zi)&&(this.removeEventListener("removerendition",f(this,zi)),B(this,zi,void 0)),typeof e=="function"&&(B(this,zi,e),this.addEventListener("removerendition",e))}get onchange(){return f(this,Xi)}set onchange(e){f(this,Xi)&&(this.removeEventListener("change",f(this,Xi)),B(this,Xi,void 0)),typeof e=="function"&&(B(this,Xi,e),this.addEventListener("change",e))}};Zi=new WeakMap,zi=new WeakMap,Xi=new WeakMap;var en,Mf=class{constructor(){J(this,"src"),J(this,"id"),J(this,"bitrate"),J(this,"codec"),q(this,en,!1)}get selected(){return f(this,en)}set selected(e){var t;let i;f(this,en)!==e&&(B(this,en,e),t=this,(i=O(t).media.audioRenditions)&&!O(i).changeRequested&&(O(i).changeRequested=!0,queueMicrotask(()=>{delete O(i).changeRequested,O(t).track.enabled&&i.dispatchEvent(new Event("change"))})))}};function Pd(e,t){let i=e.audioTracks;O(t).media=e,O(t).renditionSet||(O(t).renditionSet=new Set);let a=O(i).trackSet;a.add(t);let r=a.size-1;r in Bd.prototype||Object.defineProperty(Bd.prototype,r,{get(){return[...O(this).trackSet][r]}}),queueMicrotask(()=>{i.dispatchEvent(new Zs("addtrack",{track:t}))})}function Ud(e){var t;let i=(t=O(e).media)==null?void 0:t.audioTracks;i&&(O(i).trackSet.delete(e),queueMicrotask(()=>{i.dispatchEvent(new Zs("removetrack",{track:e}))}))}en=new WeakMap;var Ji,ea,ta,tn,Xs,Bd=class extends EventTarget{constructor(){super(),q(this,tn),q(this,Ji),q(this,ea),q(this,ta),O(this).trackSet=new Set}[Symbol.iterator](){return f(this,tn,Xs).values()}get length(){return f(this,tn,Xs).size}getTrackById(e){var t;return(t=[...f(this,tn,Xs)].find(i=>i.id===e))!=null?t:null}get onaddtrack(){return f(this,Ji)}set onaddtrack(e){f(this,Ji)&&(this.removeEventListener("addtrack",f(this,Ji)),B(this,Ji,void 0)),typeof e=="function"&&(B(this,Ji,e),this.addEventListener("addtrack",e))}get onremovetrack(){return f(this,ea)}set onremovetrack(e){f(this,ea)&&(this.removeEventListener("removetrack",f(this,ea)),B(this,ea,void 0)),typeof e=="function"&&(B(this,ea,e),this.addEventListener("removetrack",e))}get onchange(){return f(this,ta)}set onchange(e){f(this,ta)&&(this.removeEventListener("change",f(this,ta)),B(this,ta,void 0)),typeof e=="function"&&(B(this,ta,e),this.addEventListener("change",e))}};Ji=new WeakMap,ea=new WeakMap,ta=new WeakMap,tn=new WeakSet,Xs=function(){return O(this).trackSet};var an,yp=class{constructor(){J(this,"id"),J(this,"kind"),J(this,"label",""),J(this,"language",""),J(this,"sourceBuffer"),q(this,an,!1)}addRendition(e,t,i){var a;let r,n,s,o=new Mf;return o.src=e,o.codec=t,o.bitrate=i,a=this,r=O(a).media.audioRenditions,O(o).media=O(a).media,O(o).track=a,(n=O(a).renditionSet).add(o),(s=n.size-1)in xd.prototype||Object.defineProperty(xd.prototype,s,{get(){return $a(this)[s]}}),queueMicrotask(()=>{a.enabled&&r.dispatchEvent(new zs("addrendition",{rendition:o}))}),o}removeRendition(e){let t,i;t=O(e).media.audioRenditions,i=O(e).track,O(i).renditionSet.delete(e),queueMicrotask(()=>{O(e).track.enabled&&t.dispatchEvent(new zs("removerendition",{rendition:e}))})}get enabled(){return f(this,an)}set enabled(e){let t;f(this,an)!==e&&(B(this,an,e),(t=O(this).media.audioTracks)&&!O(t).changeRequested&&(O(t).changeRequested=!0,queueMicrotask(()=>{delete O(t).changeRequested,t.dispatchEvent(new Event("change"))})))}};an=new WeakMap;var Tp=Js(globalThis.HTMLMediaElement,"video"),Ap=Js(globalThis.HTMLMediaElement,"audio");function Of(e){if(!(e!=null&&e.prototype))return e;let t=Js(e,"video");(!t||`${t}`.includes("[native code]"))&&Object.defineProperty(e.prototype,"videoTracks",{get(){return(function(n){var s;let o=O(n).videoTracks;if(!o&&(o=new Od,O(n).videoTracks=o,Tp)){let l=Tp.call((s=n.nativeEl)!=null?s:n);for(let d of l)Ld(n,d);l.addEventListener("change",()=>{o.dispatchEvent(new Event("change"))}),l.addEventListener("addtrack",d=>{if([...o].some(u=>u instanceof _p)){for(let u of l)Md(u);return}Ld(n,d.track)}),l.addEventListener("removetrack",d=>{Md(d.track)})}return o})(this)}});let i=Js(e,"audio");(!i||`${i}`.includes("[native code]"))&&Object.defineProperty(e.prototype,"audioTracks",{get(){return(function(n){var s;let o=O(n).audioTracks;if(!o&&(o=new Bd,O(n).audioTracks=o,Ap)){let l=Ap.call((s=n.nativeEl)!=null?s:n);for(let d of l)Pd(n,d);l.addEventListener("change",()=>{o.dispatchEvent(new Event("change"))}),l.addEventListener("addtrack",d=>{if([...o].some(u=>u instanceof yp)){for(let u of l)Ud(u);return}Pd(n,d.track)}),l.addEventListener("removetrack",d=>{Ud(d.track)})}return o})(this)}}),"addVideoTrack"in e.prototype||(e.prototype.addVideoTrack=function(n,s="",o=""){let l=new _p;return l.kind=n,l.label=s,l.language=o,Ld(this,l),l}),"removeVideoTrack"in e.prototype||(e.prototype.removeVideoTrack=Md),"addAudioTrack"in e.prototype||(e.prototype.addAudioTrack=function(n,s="",o=""){let l=new yp;return l.kind=n,l.label=s,l.language=o,Pd(this,l),l}),"removeAudioTrack"in e.prototype||(e.prototype.removeAudioTrack=Ud),"videoRenditions"in e.prototype||Object.defineProperty(e.prototype,"videoRenditions",{get(){return a(this)}});let a=n=>{let s=O(n).videoRenditions;return s||(O(s=new Nd).media=n,O(n).videoRenditions=s),s};"audioRenditions"in e.prototype||Object.defineProperty(e.prototype,"audioRenditions",{get(){return r(this)}});let r=n=>{let s=O(n).audioRenditions;return s||(O(s=new xd).media=n,O(n).audioRenditions=s),s};return e}function Js(e,t){var i;if(e!=null&&e.prototype)return(i=Object.getOwnPropertyDescriptor(e.prototype,`${t}Tracks`))==null?void 0:i.get}var Nf=`
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" class="logo" part="logo" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2" viewBox="0 0 1600 500"><g fill="#fff"><path d="M994.287 93.486c-17.121 0-31-13.879-31-31 0-17.121 13.879-31 31-31 17.121 0 31 13.879 31 31 0 17.121-13.879 31-31 31m0-93.486c-34.509 0-62.484 27.976-62.484 62.486v187.511c0 68.943-56.09 125.033-125.032 125.033s-125.03-56.09-125.03-125.033V62.486C681.741 27.976 653.765 0 619.256 0s-62.484 27.976-62.484 62.486v187.511C556.772 387.85 668.921 500 806.771 500c137.851 0 250.001-112.15 250.001-250.003V62.486c0-34.51-27.976-62.486-62.485-62.486M1537.51 468.511c-17.121 0-31-13.879-31-31 0-17.121 13.879-31 31-31 17.121 0 31 13.879 31 31 0 17.121-13.879 31-31 31m-275.883-218.509-143.33 143.329c-24.402 24.402-24.402 63.966 0 88.368 24.402 24.402 63.967 24.402 88.369 0l143.33-143.329 143.328 143.329c24.402 24.4 63.967 24.402 88.369 0 24.403-24.402 24.403-63.966.001-88.368l-143.33-143.329.001-.004 143.329-143.329c24.402-24.402 24.402-63.965 0-88.367s-63.967-24.402-88.369 0L1349.996 161.63 1206.667 18.302c-24.402-24.401-63.967-24.402-88.369 0s-24.402 63.965 0 88.367l143.329 143.329v.004ZM437.511 468.521c-17.121 0-31-13.879-31-31 0-17.121 13.879-31 31-31 17.121 0 31 13.879 31 31 0 17.121-13.879 31-31 31M461.426 4.759C438.078-4.913 411.2.432 393.33 18.303L249.999 161.632 106.669 18.303C88.798.432 61.922-4.913 38.573 4.759 15.224 14.43-.001 37.214-.001 62.488v375.026c0 34.51 27.977 62.486 62.487 62.486 34.51 0 62.486-27.976 62.486-62.486V213.341l80.843 80.844c24.404 24.402 63.965 24.402 88.369 0l80.843-80.844v224.173c0 34.51 27.976 62.486 62.486 62.486s62.486-27.976 62.486-62.486V62.488c0-25.274-15.224-48.058-38.573-57.729" style="fill-rule:nonzero"/></g></svg>`;yd.push("castchange","entercast","leavecast");var Pt,rn,eo,nn,to,io,ao,ro,no,sn,so,y={BEACON_COLLECTION_DOMAIN:"beacon-collection-domain",CUSTOM_DOMAIN:"custom-domain",DEBUG:"debug",DISABLE_TRACKING:"disable-tracking",DISABLE_COOKIES:"disable-cookies",DRM_TOKEN:"drm-token",PLAYBACK_TOKEN:"playback-token",ENV_KEY:"env-key",MAX_RESOLUTION:"max-resolution",MIN_RESOLUTION:"min-resolution",RENDITION_ORDER:"rendition-order",PROGRAM_START_TIME:"program-start-time",PROGRAM_END_TIME:"program-end-time",ASSET_START_TIME:"asset-start-time",ASSET_END_TIME:"asset-end-time",METADATA_URL:"metadata-url",PLAYBACK_ID:"playback-id",PLAYER_SOFTWARE_NAME:"player-software-name",PLAYER_SOFTWARE_VERSION:"player-software-version",PLAYER_INIT_TIME:"player-init-time",PREFER_CMCD:"prefer-cmcd",PREFER_PLAYBACK:"prefer-playback",START_TIME:"start-time",STREAM_TYPE:"stream-type",TARGET_LIVE_WINDOW:"target-live-window",LIVE_EDGE_OFFSET:"live-edge-offset",TYPE:"type",LOGO:"logo"},xf=Object.values(y),kp="mux-video",Pf=class extends Td{constructor(){super(),q(this,sn),q(this,Pt),q(this,rn),q(this,eo),q(this,nn,{}),q(this,to,{}),q(this,io),q(this,ao),q(this,ro),q(this,no),B(this,eo,fl())}static get NAME(){return kp}static get VERSION(){return op}static get observedAttributes(){var e;return[...xf,...(e=Td.observedAttributes)!=null?e:[]]}static getTemplateHTML(e={}){let t=super.getTemplateHTML(e),i=e.logo!=="false"&&e.logo!==void 0,a=e.logo&&e.logo!=="",r=e.logo,n=i?`
      <style>
        :host {
          position: relative;
        }
        :host slot[name="logo"] {
          display: flex;
          justify-content: end;
          position: absolute;
          top: 1rem;
          right: 1rem;

        }
         :host slot[name="logo"] .logo{
          width: 5rem;
          pointer-events: none;
          user-select: none;
         }
      </style>
      <slot name="logo">
        ${a?`<img class="logo" part="logo" src="${r}" />`:Nf}
      </slot>
    `:"";return`
      ${t}
      ${n}
    `}get preferCmcd(){var e;return(e=this.getAttribute(y.PREFER_CMCD))!=null?e:void 0}set preferCmcd(e){e!==this.preferCmcd&&(e?Un.includes(e)?this.setAttribute(y.PREFER_CMCD,e):console.warn(`Invalid value for preferCmcd. Must be one of ${Un.join()}`):this.removeAttribute(y.PREFER_CMCD))}get playerInitTime(){return this.hasAttribute(y.PLAYER_INIT_TIME)?+this.getAttribute(y.PLAYER_INIT_TIME):f(this,eo)}set playerInitTime(e){e!=this.playerInitTime&&(e==null?this.removeAttribute(y.PLAYER_INIT_TIME):this.setAttribute(y.PLAYER_INIT_TIME,`${+e}`))}get playerSoftwareName(){var e;return(e=f(this,ro))!=null?e:kp}set playerSoftwareName(e){B(this,ro,e)}get playerSoftwareVersion(){var e;return(e=f(this,ao))!=null?e:op}set playerSoftwareVersion(e){B(this,ao,e)}get _hls(){var e;return(e=f(this,Pt))==null?void 0:e.engine}get mux(){var e;return(e=this.nativeEl)==null?void 0:e.mux}get error(){var e;return(e=Fc(this.nativeEl))!=null?e:null}get errorTranslator(){return f(this,no)}set errorTranslator(e){B(this,no,e)}get src(){return this.getAttribute("src")}set src(e){e!==this.src&&(e==null?this.removeAttribute("src"):this.setAttribute("src",e))}get type(){var e;return(e=this.getAttribute(y.TYPE))!=null?e:void 0}set type(e){e!==this.type&&(e?this.setAttribute(y.TYPE,e):this.removeAttribute(y.TYPE))}get autoplay(){let e=this.getAttribute("autoplay");return e!==null&&(e===""||e)}set autoplay(e){e!==this.autoplay&&(e?this.setAttribute("autoplay",typeof e=="string"?e:""):this.removeAttribute("autoplay"))}get preload(){let e=this.getAttribute("preload");return e===""?"auto":["none","metadata","auto"].includes(e)?e:super.preload}set preload(e){e!=this.getAttribute("preload")&&(["","none","metadata","auto"].includes(e)?this.setAttribute("preload",e):this.removeAttribute("preload"))}get debug(){return this.getAttribute(y.DEBUG)!=null}set debug(e){e!==this.debug&&(e?this.setAttribute(y.DEBUG,""):this.removeAttribute(y.DEBUG))}get disableTracking(){return this.hasAttribute(y.DISABLE_TRACKING)}set disableTracking(e){e!==this.disableTracking&&this.toggleAttribute(y.DISABLE_TRACKING,!!e)}get disableCookies(){return this.hasAttribute(y.DISABLE_COOKIES)}set disableCookies(e){e!==this.disableCookies&&(e?this.setAttribute(y.DISABLE_COOKIES,""):this.removeAttribute(y.DISABLE_COOKIES))}get startTime(){let e=this.getAttribute(y.START_TIME);if(e==null)return;let t=+e;return Number.isNaN(t)?void 0:t}set startTime(e){e!==this.startTime&&(e==null?this.removeAttribute(y.START_TIME):this.setAttribute(y.START_TIME,`${e}`))}get playbackId(){var e;return this.hasAttribute(y.PLAYBACK_ID)?this.getAttribute(y.PLAYBACK_ID):(e=Vc(this.src))!=null?e:void 0}set playbackId(e){e!==this.playbackId&&(e?this.setAttribute(y.PLAYBACK_ID,e):this.removeAttribute(y.PLAYBACK_ID))}get maxResolution(){var e;return(e=this.getAttribute(y.MAX_RESOLUTION))!=null?e:void 0}set maxResolution(e){e!==this.maxResolution&&(e?this.setAttribute(y.MAX_RESOLUTION,e):this.removeAttribute(y.MAX_RESOLUTION))}get minResolution(){var e;return(e=this.getAttribute(y.MIN_RESOLUTION))!=null?e:void 0}set minResolution(e){e!==this.minResolution&&(e?this.setAttribute(y.MIN_RESOLUTION,e):this.removeAttribute(y.MIN_RESOLUTION))}get renditionOrder(){var e;return(e=this.getAttribute(y.RENDITION_ORDER))!=null?e:void 0}set renditionOrder(e){e!==this.renditionOrder&&(e?this.setAttribute(y.RENDITION_ORDER,e):this.removeAttribute(y.RENDITION_ORDER))}get programStartTime(){let e=this.getAttribute(y.PROGRAM_START_TIME);if(e==null)return;let t=+e;return Number.isNaN(t)?void 0:t}set programStartTime(e){e==null?this.removeAttribute(y.PROGRAM_START_TIME):this.setAttribute(y.PROGRAM_START_TIME,`${e}`)}get programEndTime(){let e=this.getAttribute(y.PROGRAM_END_TIME);if(e==null)return;let t=+e;return Number.isNaN(t)?void 0:t}set programEndTime(e){e==null?this.removeAttribute(y.PROGRAM_END_TIME):this.setAttribute(y.PROGRAM_END_TIME,`${e}`)}get assetStartTime(){let e=this.getAttribute(y.ASSET_START_TIME);if(e==null)return;let t=+e;return Number.isNaN(t)?void 0:t}set assetStartTime(e){e==null?this.removeAttribute(y.ASSET_START_TIME):this.setAttribute(y.ASSET_START_TIME,`${e}`)}get assetEndTime(){let e=this.getAttribute(y.ASSET_END_TIME);if(e==null)return;let t=+e;return Number.isNaN(t)?void 0:t}set assetEndTime(e){e==null?this.removeAttribute(y.ASSET_END_TIME):this.setAttribute(y.ASSET_END_TIME,`${e}`)}get customDomain(){var e;return(e=this.getAttribute(y.CUSTOM_DOMAIN))!=null?e:void 0}set customDomain(e){e!==this.customDomain&&(e?this.setAttribute(y.CUSTOM_DOMAIN,e):this.removeAttribute(y.CUSTOM_DOMAIN))}get drmToken(){var e;return(e=this.getAttribute(y.DRM_TOKEN))!=null?e:void 0}set drmToken(e){e!==this.drmToken&&(e?this.setAttribute(y.DRM_TOKEN,e):this.removeAttribute(y.DRM_TOKEN))}get playbackToken(){var e,t,i,a;if(this.hasAttribute(y.PLAYBACK_TOKEN))return(e=this.getAttribute(y.PLAYBACK_TOKEN))!=null?e:void 0;if(this.hasAttribute(y.PLAYBACK_ID)){let[,r]=cl((t=this.playbackId)!=null?t:"");return(i=new URLSearchParams(r).get("token"))!=null?i:void 0}if(this.src)return(a=new URLSearchParams(this.src).get("token"))!=null?a:void 0}set playbackToken(e){e!==this.playbackToken&&(e?this.setAttribute(y.PLAYBACK_TOKEN,e):this.removeAttribute(y.PLAYBACK_TOKEN))}get tokens(){let e=this.getAttribute(y.PLAYBACK_TOKEN),t=this.getAttribute(y.DRM_TOKEN);return{...f(this,to),...e!=null?{playback:e}:{},...t!=null?{drm:t}:{}}}set tokens(e){B(this,to,e!=null?e:{})}get ended(){return $c(this.nativeEl,this._hls)}get envKey(){var e;return(e=this.getAttribute(y.ENV_KEY))!=null?e:void 0}set envKey(e){e!==this.envKey&&(e?this.setAttribute(y.ENV_KEY,e):this.removeAttribute(y.ENV_KEY))}get beaconCollectionDomain(){var e;return(e=this.getAttribute(y.BEACON_COLLECTION_DOMAIN))!=null?e:void 0}set beaconCollectionDomain(e){e!==this.beaconCollectionDomain&&(e?this.setAttribute(y.BEACON_COLLECTION_DOMAIN,e):this.removeAttribute(y.BEACON_COLLECTION_DOMAIN))}get streamType(){var e;return(e=this.getAttribute(y.STREAM_TYPE))!=null?e:yl(this.nativeEl)}set streamType(e){e!==this.streamType&&(e?this.setAttribute(y.STREAM_TYPE,e):this.removeAttribute(y.STREAM_TYPE))}get targetLiveWindow(){return this.hasAttribute(y.TARGET_LIVE_WINDOW)?+this.getAttribute(y.TARGET_LIVE_WINDOW):eb(this.nativeEl)}set targetLiveWindow(e){e!=this.targetLiveWindow&&(e==null?this.removeAttribute(y.TARGET_LIVE_WINDOW):this.setAttribute(y.TARGET_LIVE_WINDOW,`${+e}`))}get liveEdgeStart(){var e,t;if(this.hasAttribute(y.LIVE_EDGE_OFFSET)){let{liveEdgeOffset:i}=this,a=(e=this.nativeEl.seekable.end(0))!=null?e:0;return Math.max((t=this.nativeEl.seekable.start(0))!=null?t:0,a-i)}return tb(this.nativeEl)}get liveEdgeOffset(){if(this.hasAttribute(y.LIVE_EDGE_OFFSET))return+this.getAttribute(y.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){e!=this.liveEdgeOffset&&(e==null?this.removeAttribute(y.LIVE_EDGE_OFFSET):this.setAttribute(y.LIVE_EDGE_OFFSET,`${+e}`))}get seekable(){return Tl(this.nativeEl)}async addCuePoints(e){return Ic(this.nativeEl,e)}get activeCuePoint(){return Rc(this.nativeEl)}get cuePoints(){return(function(e,t={label:vl}){let i=_r(e,t.label,"metadata");return i!=null&&i.cues?Array.from(i.cues,a=>El(a)):[]})(this.nativeEl)}async addChapters(e){return Dc(this.nativeEl,e)}get activeChapter(){return Lc(this.nativeEl)}get chapters(){return(function(e,t={label:bl}){var i;let a=_r(e,t.label,"chapters");return(i=a==null?void 0:a.cues)!=null&&i.length?Array.from(a.cues,r=>gl(r)):[]})(this.nativeEl)}getStartDate(){return(function(e,t){if(t){let i=t.playingDate;if(i!=null)return new Date(i.getTime()-1e3*e.currentTime)}return typeof e.getStartDate=="function"?e.getStartDate():new Date(NaN)})(this.nativeEl,this._hls)}get currentPdt(){var e,t;return e=this.nativeEl,(t=this._hls)&&t.playingDate?t.playingDate:new Date(typeof e.getStartDate=="function"?e.getStartDate().getTime()+1e3*e.currentTime:NaN)}get preferPlayback(){let e=this.getAttribute(y.PREFER_PLAYBACK);if(e===At.MSE||e===At.NATIVE)return e}set preferPlayback(e){e!==this.preferPlayback&&(e===At.MSE||e===At.NATIVE?this.setAttribute(y.PREFER_PLAYBACK,e):this.removeAttribute(y.PREFER_PLAYBACK))}get metadata(){return{...this.getAttributeNames().filter(e=>e.startsWith("metadata-")&&![y.METADATA_URL].includes(e)).reduce((e,t)=>{let i=this.getAttribute(t);return i!=null&&(e[t.replace(/^metadata-/,"").replace(/-/g,"_")]=i),e},{}),...f(this,nn)}}set metadata(e){B(this,nn,e!=null?e:{}),this.mux&&this.mux.emit("hb",f(this,nn))}get _hlsConfig(){return f(this,io)}set _hlsConfig(e){B(this,io,e)}get logo(){return this.getAttribute(y.LOGO)}set logo(e){e?this.setAttribute(y.LOGO,e):this.removeAttribute(y.LOGO)}load(){B(this,Pt,rb(this,this.nativeEl,f(this,Pt)))}unload(){Yc(this.nativeEl,f(this,Pt)),B(this,Pt,void 0)}attributeChangedCallback(e,t,i){var a,r;switch(Td.observedAttributes.includes(e)&&!["src","autoplay","preload"].includes(e)&&super.attributeChangedCallback(e,t,i),e){case y.PLAYER_SOFTWARE_NAME:this.playerSoftwareName=i!=null?i:void 0;break;case y.PLAYER_SOFTWARE_VERSION:this.playerSoftwareVersion=i!=null?i:void 0;break;case"src":{let n=!!t,s=!!i;!n&&s?ae(this,sn,so).call(this):n&&!s?this.unload():n&&s&&(this.unload(),ae(this,sn,so).call(this));break}case"autoplay":if(i===t)break;(a=f(this,Pt))==null||a.setAutoplay(this.autoplay);break;case"preload":if(i===t)break;(r=f(this,Pt))==null||r.setPreload(i);break;case y.PLAYBACK_ID:this.src=_l(this);break;case y.DEBUG:{let n=this.debug;this.mux&&console.info("Cannot toggle debug mode of mux data after initialization. Make sure you set all metadata to override before setting the src."),this._hls&&(this._hls.config.debug=n);break}case y.METADATA_URL:i&&fetch(i).then(n=>n.json()).then(n=>this.metadata=n).catch(()=>console.error(`Unable to load or parse metadata JSON from metadata-url ${i}!`));break;case y.STREAM_TYPE:(i==null||i!==t)&&this.dispatchEvent(new CustomEvent("streamtypechange",{composed:!0,bubbles:!0}));break;case y.TARGET_LIVE_WINDOW:(i==null||i!==t)&&this.dispatchEvent(new CustomEvent("targetlivewindowchange",{composed:!0,bubbles:!0,detail:this.targetLiveWindow}))}}connectedCallback(){var e;(e=super.connectedCallback)==null||e.call(this),this.nativeEl&&this.src&&!f(this,Pt)&&ae(this,sn,so).call(this)}disconnectedCallback(){this.unload()}};Pt=new WeakMap,rn=new WeakMap,eo=new WeakMap,nn=new WeakMap,to=new WeakMap,io=new WeakMap,ao=new WeakMap,ro=new WeakMap,no=new WeakMap,sn=new WeakSet,so=async function(){f(this,rn)||(await B(this,rn,Promise.resolve()),B(this,rn,null),this.load())};var oo,Wd=class extends Df(Of(Pf)){constructor(){super(...arguments),q(this,oo)}get muxCastCustomData(){return{mux:{playbackId:this.playbackId,minResolution:this.minResolution,maxResolution:this.maxResolution,renditionOrder:this.renditionOrder,customDomain:this.customDomain,tokens:{drm:this.drmToken},envKey:this.envKey,metadata:this.metadata,disableCookies:this.disableCookies,disableTracking:this.disableTracking,beaconCollectionDomain:this.beaconCollectionDomain,startTime:this.startTime,preferCmcd:this.preferCmcd}}}get castCustomData(){var e;return(e=f(this,oo))!=null?e:this.muxCastCustomData}set castCustomData(e){B(this,oo,e)}};oo=new WeakMap,_d.customElements.get("mux-video")||(_d.customElements.define("mux-video",Wd),_d.MuxVideoElement=Wd);var wp=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},$=(e,t,i)=>(wp(e,t,"read from private field"),i?i.call(e):t.get(e)),Ut=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ii=(e,t,i,a)=>(wp(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let Uf={processCallback(e,t,i){if(i){for(let[a,r]of t)if(a in i){let n=i[a];typeof n=="boolean"&&r instanceof Et&&typeof r.element[r.attributeName]=="boolean"?r.booleanValue=n:typeof n=="function"&&r instanceof Et?r.element[r.attributeName]=n:r.value=n}}}};class lo extends _.DocumentFragment{constructor(t,i,a=Uf){var r;super(),Ut(this,Za,void 0),Ut(this,_o,void 0),this.append(t.content.cloneNode(!0)),ii(this,Za,Sp(this)),ii(this,_o,a),(r=a.createCallback)==null||r.call(a,this,$(this,Za),i),a.processCallback(this,$(this,Za),i)}update(t){$(this,_o).processCallback(this,$(this,Za),t)}}Za=new WeakMap,_o=new WeakMap;let Sp=(e,t=[])=>{let i,a;for(let r of e.attributes||[])if(r.value.includes("{{")){let n=new Bf;for([i,a]of Rp(r.value))if(i){let s=new Et(e,r.name,r.namespaceURI);n.append(s),t.push([a,s])}else n.append(a);r.value=n.toString()}for(let r of e.childNodes)if(r.nodeType!==1||r instanceof HTMLTemplateElement){let n=r.data;if(r.nodeType===1||n.includes("{{")){let s=[];if(n)for([i,a]of Rp(n))if(i){let o=new Ya(e);s.push(o),t.push([a,o])}else s.push(new Text(a));else if(r instanceof HTMLTemplateElement){let o=new Lp(e,r);s.push(o),t.push([o.expression,o])}r.replaceWith(...s.flatMap(o=>o.replacementNodes||[o]))}}else Sp(r,t);return t},Ip={},Rp=e=>{let t="",i=0,a=Ip[e],r=0,n;if(a)return a;for(a=[];n=e[r];r++)n==="{"&&e[r+1]==="{"&&e[r-1]!=="\\"&&e[r+2]&&++i==1?(t&&a.push([0,t]),t="",r++):n!=="}"||e[r+1]!=="}"||e[r-1]==="\\"||--i?t+=n||"":(a.push([1,t.trim()]),t="",r++);return t&&a.push([0,(i>0?"{{":"")+t]),Ip[e]=a};class Cp{get value(){return""}set value(t){}toString(){return this.value}}let Dp=new WeakMap;class Bf{constructor(){Ut(this,oa,[])}[Symbol.iterator](){return $(this,oa).values()}get length(){return $(this,oa).length}item(t){return $(this,oa)[t]}append(...t){for(let i of t)i instanceof Et&&Dp.set(i,this),$(this,oa).push(i)}toString(){return $(this,oa).join("")}}oa=new WeakMap;class Et extends Cp{constructor(t,i,a){super(),Ut(this,la),Ut(this,pn,""),Ut(this,fi,void 0),Ut(this,_i,void 0),Ut(this,yi,void 0),ii(this,fi,t),ii(this,_i,i),ii(this,yi,a)}get attributeName(){return $(this,_i)}get attributeNamespace(){return $(this,yi)}get element(){return $(this,fi)}get value(){return $(this,pn)}set value(t){$(this,pn)!==t&&(ii(this,pn,t),$(this,la,za)&&$(this,la,za).length!==1?$(this,fi).setAttributeNS($(this,yi),$(this,_i),$(this,la,za).toString()):t==null?$(this,fi).removeAttributeNS($(this,yi),$(this,_i)):$(this,fi).setAttributeNS($(this,yi),$(this,_i),t))}get booleanValue(){return $(this,fi).hasAttributeNS($(this,yi),$(this,_i))}set booleanValue(t){if($(this,la,za)&&$(this,la,za).length!==1)throw new DOMException("Value is not fully templatized");this.value=t?"":null}}pn=new WeakMap,fi=new WeakMap,_i=new WeakMap,yi=new WeakMap,la=new WeakSet,za=function(){return Dp.get(this)};class Ya extends Cp{constructor(t,i){super(),Ut(this,yo,void 0),Ut(this,gt,void 0),ii(this,yo,t),ii(this,gt,i?[...i]:[new Text])}get replacementNodes(){return $(this,gt)}get parentNode(){return $(this,yo)}get nextSibling(){return $(this,gt)[$(this,gt).length-1].nextSibling}get previousSibling(){return $(this,gt)[0].previousSibling}get value(){return $(this,gt).map(t=>t.textContent).join("")}set value(t){this.replace(t)}replace(...t){let i=t.flat().flatMap(a=>a==null?[new Text]:a.forEach?[...a]:a.nodeType===11?[...a.childNodes]:a.nodeType?[a]:[new Text(a)]);i.length||i.push(new Text),ii(this,gt,(function(a,r,n,s=null){let o=0,l,d,u,c=n.length,m=r.length;for(;o<c&&o<m&&r[o]==n[o];)o++;for(;o<c&&o<m&&n[c-1]==r[m-1];)s=n[--m,--c];if(o==m)for(;o<c;)a.insertBefore(n[o++],s);if(o==c)for(;o<m;)a.removeChild(r[o++]);else{for(l=r[o];o<c;)u=n[o++],d=l?l.nextSibling:s,l==u?l=d:o<c&&n[o]==d?(a.replaceChild(u,l),l=d):a.insertBefore(u,l);for(;l!=s;)d=l.nextSibling,a.removeChild(l),l=d}return n})($(this,gt)[0].parentNode,$(this,gt),i,this.nextSibling))}}yo=new WeakMap,gt=new WeakMap;class Lp extends Ya{constructor(t,i){let a=i.getAttribute("directive")||i.getAttribute("type"),r=i.getAttribute("expression")||i.getAttribute(a)||"";r.startsWith("{{")&&(r=r.trim().slice(2,-2).trim()),super(t),this.expression=r,this.template=i,this.directive=a}}let Mp={string:e=>String(e)};class Op{constructor(t){this.template=t,this.state=void 0}}let ia=new WeakMap,aa=new WeakMap,Hd={partial:(e,t)=>{t[e.expression]=new Op(e.template)},if:(e,t)=>{var i;if(xp(e.expression,t))if(ia.get(e)!==e.template){ia.set(e,e.template);let a=new lo(e.template,t,Vd);e.replace(a),aa.set(e,a)}else(i=aa.get(e))==null||i.update(t);else e.replace(""),ia.delete(e),aa.delete(e)}},Wf=Object.keys(Hd),Vd={processCallback(e,t,i){var a,r;if(i)for(let[n,s]of t){if(s instanceof Lp){if(!s.directive){let l=Wf.find(d=>s.template.hasAttribute(d));l&&(s.directive=l,s.expression=s.template.getAttribute(l))}(a=Hd[s.directive])==null||a.call(Hd,s,i);continue}let o=xp(n,i);if(o instanceof Op){ia.get(s)!==o.template?(ia.set(s,o.template),s.value=o=new lo(o.template,o.state,Vd),aa.set(s,o)):(r=aa.get(s))==null||r.update(o.state);continue}o?(s instanceof Et&&s.attributeName.startsWith("aria-")&&(o=String(o)),s instanceof Et?typeof o=="boolean"?s.booleanValue=o:typeof o=="function"?s.element[s.attributeName]=o:s.value=o:(s.value=o,ia.delete(s),aa.delete(s))):s instanceof Et?s.value=void 0:(s.value=void 0,ia.delete(s),aa.delete(s))}}},Np={"!":e=>!e,"!!":e=>!!e,"==":(e,t)=>e==t,"!=":(e,t)=>e!=t,">":(e,t)=>e>t,">=":(e,t)=>e>=t,"<":(e,t)=>e<t,"<=":(e,t)=>e<=t,"??":(e,t)=>e!=null?e:t,"|":(e,t)=>{var i;return(i=Mp[t])==null?void 0:i.call(Mp,e)}};function xp(e,t={}){var i,a,r,n,s,o,l;let d=(function(u,c){let m,p,b,g=[];for(;u;){for(let E in b=null,m=u.length,c)(p=c[E].exec(u))&&p.index<m&&(b={token:p[0],type:E,matches:p.slice(1)},m=p.index);m&&g.push({token:u.substr(0,m),type:void 0}),b&&g.push(b),u=u.substr(m+(b?b.token.length:0))}return g})(e,{boolean:/true|false/,number:/-?\d+\.?\d*/,string:/(["'])((?:\\.|[^\\])*?)\1/,operator:/[!=><][=!]?|\?\?|\|/,ws:/\s+/,param:/[$a-z_][$\w]*/i}).filter(({type:u})=>u!=="ws");if(d.length===0||d.some(({type:u})=>!u))return on(e);if(((i=d[0])==null?void 0:i.token)===">"){let u=t[(a=d[1])==null?void 0:a.token];if(!u)return on(e);let c={...t};u.state=c;let m=d.slice(2);for(let p=0;p<m.length;p+=3){let b=(r=m[p])==null?void 0:r.token,g=(n=m[p+1])==null?void 0:n.token,E=(s=m[p+2])==null?void 0:s.token;b&&g==="="&&(c[b]=ln(E,t))}return u}if(d.length===1)return uo(d[0])?ln(d[0].token,t):on(e);if(d.length===2){let u=Np[(o=d[0])==null?void 0:o.token];return u&&uo(d[1])?u(ln(d[1].token,t)):on(e)}if(d.length===3){let u=(l=d[1])==null?void 0:l.token,c=Np[u];if(!c||!uo(d[0])||!uo(d[2]))return on(e);let m=ln(d[0].token,t);return c(m,u==="|"?d[2].token:ln(d[2].token,t))}}function on(e){return console.warn(`Warning: invalid expression \`${e}\``),!1}function uo({type:e}){return["number","boolean","string","param"].includes(e)}function ln(e,t){let i=e[0],a=e.slice(-1);return e==="true"||e==="false"?e==="true":i===a&&["'",'"'].includes(i)?e.slice(1,-1):th(e)?parseFloat(e):t[e]}var Fd=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},qd=(e,t,i)=>(Fd(e,t,"read from private field"),i?i.call(e):t.get(e)),dn=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},ra=(e,t,i,a)=>(Fd(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),Kd=(e,t,i)=>(Fd(e,t,"access private method"),i);let $d={mediatargetlivewindow:"targetlivewindow",mediastreamtype:"streamtype"},Pp=W.createElement("template");Pp.innerHTML=`
  <style>
    :host {
      display: inline-block;
      line-height: 0;
    }

    media-controller {
      width: 100%;
      height: 100%;
    }

    media-captions-button:not([mediasubtitleslist]),
    media-captions-menu:not([mediasubtitleslist]),
    media-captions-menu-button:not([mediasubtitleslist]),
    media-audio-track-menu[mediaaudiotrackunavailable],
    media-audio-track-menu-button[mediaaudiotrackunavailable],
    media-rendition-menu[mediarenditionunavailable],
    media-rendition-menu-button[mediarenditionunavailable],
    media-volume-range[mediavolumeunavailable],
    media-airplay-button[mediaairplayunavailable],
    media-fullscreen-button[mediafullscreenunavailable],
    media-cast-button[mediacastunavailable],
    media-pip-button[mediapipunavailable] {
      display: none;
    }
  </style>
`;class co extends _.HTMLElement{constructor(){super(),dn(this,su),dn(this,Ao),dn(this,Xa,void 0),dn(this,To,void 0),dn(this,Ja,void 0),this.shadowRoot?this.renderRoot=this.shadowRoot:(this.renderRoot=this.attachShadow({mode:"open"}),this.createRenderer());let t=new MutationObserver(i=>{var a;(!this.mediaController||(a=this.mediaController)!=null&&a.breakpointsComputed)&&i.some(r=>{let n=r.target;return n===this||n.localName==="media-controller"&&!!($d[r.attributeName]||r.attributeName.startsWith("breakpoint"))})&&this.render()});t.observe(this,{attributes:!0}),t.observe(this.renderRoot,{attributes:!0,subtree:!0}),this.addEventListener(Zt.BREAKPOINTS_COMPUTED,this.render),Kd(this,su,nv).call(this,"template")}get mediaController(){return this.renderRoot.querySelector("media-controller")}get template(){var t;return(t=qd(this,Xa))!=null?t:this.constructor.template}set template(t){ra(this,Ja,null),ra(this,Xa,t),this.createRenderer()}get props(){var t,i,a;let r=[...Array.from((i=(t=this.mediaController)==null?void 0:t.attributes)!=null?i:[]).filter(({name:s})=>$d[s]||s.startsWith("breakpoint")),...Array.from(this.attributes)],n={};for(let s of r){let o=(a=$d[s.name])!=null?a:s.name.replace(/[-_]([a-z])/g,(d,u)=>u.toUpperCase()),{value:l}=s;l!=null?(th(l)&&(l=parseFloat(l)),n[o]=l===""||l):n[o]=!1}return n}attributeChangedCallback(t,i,a){t==="template"&&i!=a&&Kd(this,Ao,ou).call(this)}connectedCallback(){Kd(this,Ao,ou).call(this)}createRenderer(){this.template&&this.template!==qd(this,To)&&(ra(this,To,this.template),this.renderer=new lo(this.template,this.props,this.constructor.processor),this.renderRoot.textContent="",this.renderRoot.append(Pp.content.cloneNode(!0),this.renderer))}render(){var t;(t=this.renderer)==null||t.update(this.props)}}async function Hf(e){let t=await fetch(e);if(t.status!==200)throw Error(`Failed to load resource: the server responded with a status of ${t.status}`);return t.text()}function Up(e){return e.split("-")[0]}Xa=new WeakMap,To=new WeakMap,Ja=new WeakMap,su=new WeakSet,nv=function(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}},Ao=new WeakSet,ou=function(){var e;let t=this.getAttribute("template");if(!t||t===qd(this,Ja))return;let i=this.getRootNode(),a=(e=i==null?void 0:i.getElementById)==null?void 0:e.call(i,t);if(a){ra(this,Ja,t),ra(this,Xa,a),this.createRenderer();return}(function(r){if(!/^(\/|\.\/|https?:\/\/)/.test(r))return!1;let n=/^https?:\/\//.test(r)?void 0:location.origin;try{new URL(r,n)}catch{return!1}return!0})(t)&&(ra(this,Ja,t),Hf(t).then(r=>{let n=W.createElement("template");n.innerHTML=r,ra(this,Xa,n),this.createRenderer()}).catch(console.error))},co.observedAttributes=["template"],co.processor=Vd,_.customElements.get("media-theme")||_.customElements.define("media-theme",co);class Yd extends Event{constructor({action:t="auto",relatedTarget:i,...a}){super("invoke",a),this.action=t,this.relatedTarget=i}}class Vf extends Event{constructor({newState:t,oldState:i,...a}){super("toggle",a),this.newState=t,this.oldState=i}}var Gd=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},X=(e,t,i)=>(Gd(e,t,"read from private field"),i?i.call(e):t.get(e)),se=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Bt=(e,t,i,a)=>(Gd(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),he=(e,t,i)=>(Gd(e,t,"access private method"),i);function Ga({type:e,text:t,value:i,checked:a}){let r=W.createElement("media-chrome-menu-item");r.type=e!=null?e:"",r.part.add("menu-item"),e&&r.part.add(e),r.value=i,r.checked=a;let n=W.createElement("span");return n.textContent=t,r.append(n),r}function na(e,t){let i=e.querySelector(`:scope > [slot="${t}"]`);if((i==null?void 0:i.nodeName)=="SLOT"&&(i=i.assignedElements({flatten:!0})[0]),i)return i.cloneNode(!0);let a=e.shadowRoot.querySelector(`[name="${t}"] > svg`);return a?a.cloneNode(!0):""}let Bp=W.createElement("template");Bp.innerHTML=`
  <style>
    :host {
      font: var(--media-font,
        var(--media-font-weight, normal)
        var(--media-font-size, 14px) /
        var(--media-text-content-height, var(--media-control-height, 24px))
        var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
      color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
      --_menu-bg: rgb(20 20 30 / .8);
      background: var(--media-menu-background, var(--media-control-background, var(--media-secondary-color, var(--_menu-bg))));
      border-radius: var(--media-menu-border-radius);
      border: var(--media-menu-border, none);
      display: var(--media-menu-display, inline-flex);
      transition: var(--media-menu-transition-in,
        visibility 0s,
        opacity .2s ease-out,
        transform .15s ease-out,
        left .2s ease-in-out,
        min-width .2s ease-in-out,
        min-height .2s ease-in-out
      ) !important;
      
      visibility: var(--media-menu-visibility, visible);
      opacity: var(--media-menu-opacity, 1);
      max-height: var(--media-menu-max-height, var(--_menu-max-height, 300px));
      transform: var(--media-menu-transform-in, translateY(0) scale(1));
      flex-direction: column;
      
      min-height: 0;
      position: relative;
      bottom: var(--_menu-bottom);
      box-sizing: border-box;
    } 

    @-moz-document url-prefix() {
      :host{
        --_menu-bg: rgb(20 20 30);
      }
    }

    :host([hidden]) {
      transition: var(--media-menu-transition-out,
        visibility .15s ease-in,
        opacity .15s ease-in,
        transform .15s ease-in
      ) !important;
      visibility: var(--media-menu-hidden-visibility, hidden);
      opacity: var(--media-menu-hidden-opacity, 0);
      max-height: var(--media-menu-hidden-max-height,
        var(--media-menu-max-height, var(--_menu-max-height, 300px)));
      transform: var(--media-menu-transform-out, translateY(2px) scale(.99));
      pointer-events: none;
    }

    :host([slot="submenu"]) {
      background: none;
      width: 100%;
      min-height: 100%;
      position: absolute;
      bottom: 0;
      right: -100%;
    }

    #container {
      display: flex;
      flex-direction: column;
      min-height: 0;
      transition: transform .2s ease-out;
      transform: translate(0, 0);
    }

    #container.has-expanded {
      transition: transform .2s ease-in;
      transform: translate(-100%, 0);
    }

    button {
      background: none;
      color: inherit;
      border: none;
      padding: 0;
      font: inherit;
      outline: inherit;
      display: inline-flex;
      align-items: center;
    }

    slot[name="header"][hidden] {
      display: none;
    }

    slot[name="header"] > *,
    slot[name="header"]::slotted(*) {
      padding: .4em .7em;
      border-bottom: 1px solid rgb(255 255 255 / .25);
      cursor: var(--media-cursor, default);
    }

    slot[name="header"] > button[part~="back"],
    slot[name="header"]::slotted(button[part~="back"]) {
      cursor: var(--media-cursor, pointer);
    }

    svg[part~="back"] {
      height: var(--media-menu-icon-height, var(--media-control-height, 24px));
      fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
      display: block;
      margin-right: .5ch;
    }

    slot:not([name]) {
      gap: var(--media-menu-gap);
      flex-direction: var(--media-menu-flex-direction, column);
      overflow: var(--media-menu-overflow, hidden auto);
      display: flex;
      min-height: 0;
    }

    :host([role="menu"]) slot:not([name]) {
      padding-block: .4em;
    }

    slot:not([name])::slotted([role="menu"]) {
      background: none;
    }

    media-chrome-menu-item > span {
      margin-right: .5ch;
      max-width: var(--media-menu-item-max-width);
      text-overflow: ellipsis;
      overflow: hidden;
    }
  </style>
  <style id="layout-row" media="width:0">

    slot[name="header"] > *,
    slot[name="header"]::slotted(*) {
      padding: .4em .5em;
    }

    slot:not([name]) {
      gap: var(--media-menu-gap, .25em);
      flex-direction: var(--media-menu-flex-direction, row);
      padding-inline: .5em;
    }

    media-chrome-menu-item {
      padding: .3em .5em;
    }

    media-chrome-menu-item[aria-checked="true"] {
      background: var(--media-menu-item-checked-background, rgb(255 255 255 / .2));
    }

    
    media-chrome-menu-item::part(checked-indicator) {
      display: var(--media-menu-item-checked-indicator-display, none);
    }
  </style>
  <div id="container">
    <slot name="header" hidden>
      <button part="back button" aria-label="Back to previous menu">
        <slot name="back-icon">
          <svg aria-hidden="true" viewBox="0 0 20 24" part="back indicator">
            <path d="m11.88 17.585.742-.669-4.2-4.665 4.2-4.666-.743-.669-4.803 5.335 4.803 5.334Z"/>
          </svg>
        </slot>
        <slot name="title"></slot>
      </button>
    </slot>
    <slot></slot>
  </div>
  <slot name="checked-indicator" hidden></slot>
`;let sa={STYLE:"style",HIDDEN:"hidden",DISABLED:"disabled",ANCHOR:"anchor"};class ai extends _.HTMLElement{constructor(){super(),se(this,lu),se(this,Io),se(this,uu),se(this,cu),se(this,hu),se(this,ir),se(this,Ro),se(this,pu),se(this,vu),se(this,Eu),se(this,bu),se(this,gu),se(this,fu),se(this,bn),se(this,_u),se(this,gn),se(this,Lo),se(this,Ft,null),se(this,da,null),se(this,Ti,null),se(this,ko,new Set),se(this,wo,void 0),se(this,ua,!1),se(this,vn,null),se(this,So,()=>{let t=X(this,ko),i=new Set(this.items);for(let a of t)i.has(a)||this.dispatchEvent(new CustomEvent("removemenuitem",{detail:a}));for(let a of i)t.has(a)||this.dispatchEvent(new CustomEvent("addmenuitem",{detail:a}));Bt(this,ko,i)}),se(this,er,()=>{he(this,ir,En).call(this),he(this,Ro,mu).call(this,!1)}),se(this,tr,()=>{he(this,ir,En).call(this)}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.nativeEl=this.constructor.template.content.cloneNode(!0),this.shadowRoot.append(this.nativeEl)),this.container=this.shadowRoot.querySelector("#container"),this.defaultSlot=this.shadowRoot.querySelector("slot:not([name])"),this.shadowRoot.addEventListener("slotchange",this),Bt(this,wo,new MutationObserver(X(this,So))),X(this,wo).observe(this.defaultSlot,{childList:!0})}static get observedAttributes(){return[sa.DISABLED,sa.HIDDEN,sa.STYLE,sa.ANCHOR,z.MEDIA_CONTROLLER]}static formatMenuItemText(t,i){return t}enable(){this.addEventListener("click",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this),this.addEventListener("invoke",this),this.addEventListener("toggle",this)}disable(){this.removeEventListener("click",this),this.removeEventListener("focusout",this),this.removeEventListener("keyup",this),this.removeEventListener("invoke",this),this.removeEventListener("toggle",this)}handleEvent(t){switch(t.type){case"slotchange":he(this,lu,sv).call(this,t);break;case"invoke":he(this,uu,ov).call(this,t);break;case"click":he(this,pu,uv).call(this,t);break;case"toggle":he(this,Eu,hv).call(this,t);break;case"focusout":he(this,gu,pv).call(this,t);break;case"keydown":he(this,fu,vv).call(this,t)}}connectedCallback(){var t,i;Bt(this,vn,bh(this.shadowRoot,":host")),he(this,Io,du).call(this),this.hasAttribute("disabled")||this.enable(),this.role||(this.role="menu"),Bt(this,Ft,Il(this)),(i=(t=X(this,Ft))==null?void 0:t.associateElement)==null||i.call(t,this),this.hidden||(ga(un(this),X(this,er)),ga(this,X(this,tr)))}disconnectedCallback(){var t,i;fa(un(this),X(this,er)),fa(this,X(this,tr)),this.disable(),(i=(t=X(this,Ft))==null?void 0:t.unassociateElement)==null||i.call(t,this),Bt(this,Ft,null)}attributeChangedCallback(t,i,a){var r,n,s,o;t===sa.HIDDEN&&a!==i?(X(this,ua)||Bt(this,ua,!0),this.hidden?he(this,hu,dv).call(this):he(this,cu,lv).call(this),this.dispatchEvent(new Vf({oldState:this.hidden?"open":"closed",newState:this.hidden?"closed":"open",bubbles:!0}))):t===z.MEDIA_CONTROLLER?(i&&((n=(r=X(this,Ft))==null?void 0:r.unassociateElement)==null||n.call(r,this),Bt(this,Ft,null)),a&&this.isConnected&&(Bt(this,Ft,Il(this)),(o=(s=X(this,Ft))==null?void 0:s.associateElement)==null||o.call(s,this))):t===sa.DISABLED&&a!==i?a==null?this.enable():this.disable():t===sa.STYLE&&a!==i&&he(this,Io,du).call(this)}formatMenuItemText(t,i){return this.constructor.formatMenuItemText(t,i)}get anchor(){return this.getAttribute("anchor")}set anchor(t){this.setAttribute("anchor",`${t}`)}get anchorElement(){var t;return this.anchor?(t=Kn(this))==null?void 0:t.querySelector(`#${this.anchor}`):null}get items(){return this.defaultSlot.assignedElements({flatten:!0}).filter(Ff)}get radioGroupItems(){return this.items.filter(t=>t.role==="menuitemradio")}get checkedItems(){return this.items.filter(t=>t.checked)}get value(){var t,i;return(i=(t=this.checkedItems[0])==null?void 0:t.value)!=null?i:""}set value(t){let i=this.items.find(a=>a.value===t);i&&he(this,Lo,yu).call(this,i)}focus(){if(Bt(this,da,Rl()),this.items.length){he(this,gn,Do).call(this,this.items[0]),this.items[0].focus();return}let t=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');t==null||t.focus()}handleSelect(t){var i;let a=he(this,bn,Co).call(this,t);a&&(he(this,Lo,yu).call(this,a,a.type==="checkbox"),X(this,Ti)&&!this.hidden&&((i=X(this,da))==null||i.focus(),this.hidden=!0))}get keysUsed(){return["Enter","Escape","Tab"," ","ArrowDown","ArrowUp","Home","End"]}handleMove(t){var i,a;let{key:r}=t,n=this.items,s=(a=(i=he(this,bn,Co).call(this,t))!=null?i:he(this,_u,Ev).call(this))!=null?a:n[0],o=Math.max(0,n.indexOf(s));r==="ArrowDown"?o++:r==="ArrowUp"?o--:t.key==="Home"?o=0:t.key==="End"&&(o=n.length-1),o<0&&(o=n.length-1),o>n.length-1&&(o=0),he(this,gn,Do).call(this,n[o]),n[o].focus()}}function Ff(e){return["menuitem","menuitemradio","menuitemcheckbox"].includes(e==null?void 0:e.role)}function un(e){var t;return(t=e.getAttribute("bounds")?_a(e,`#${e.getAttribute("bounds")}`):at(e)||e.parentElement)!=null?t:e}Ft=new WeakMap,da=new WeakMap,Ti=new WeakMap,ko=new WeakMap,wo=new WeakMap,ua=new WeakMap,vn=new WeakMap,lu=new WeakSet,sv=function(e){let t=e.target;for(let i of t.assignedNodes({flatten:!0}))i.nodeType===3&&i.textContent.trim()===""&&i.remove();["header","title"].includes(t.name)&&(this.shadowRoot.querySelector('slot[name="header"]').hidden=t.assignedNodes().length===0),t.name||X(this,So).call(this)},So=new WeakMap,Io=new WeakSet,du=function(){var e;let t=this.shadowRoot.querySelector("#layout-row"),i=(e=getComputedStyle(this).getPropertyValue("--media-menu-layout"))==null?void 0:e.trim();t.setAttribute("media",i==="row"?"":"width:0")},uu=new WeakSet,ov=function(e){Bt(this,Ti,e.relatedTarget),Xt(this,e.relatedTarget)||(this.hidden=!this.hidden)},cu=new WeakSet,lv=function(){var e;(e=X(this,Ti))==null||e.setAttribute("aria-expanded","true"),this.addEventListener("transitionend",()=>this.focus(),{once:!0}),ga(un(this),X(this,er)),ga(this,X(this,tr))},hu=new WeakSet,dv=function(){var e;(e=X(this,Ti))==null||e.setAttribute("aria-expanded","false"),fa(un(this),X(this,er)),fa(this,X(this,tr))},er=new WeakMap,tr=new WeakMap,ir=new WeakSet,En=function(e){if(this.hasAttribute("mediacontroller")&&!this.anchor||this.hidden||!this.anchorElement)return;let{x:t,y:i}=(function({anchor:u,floating:c,placement:m}){let{x:p,y:b}=(function({anchor:g,floating:E},v){let T,A=(["top","bottom"].includes(Up(v))?"y":"x")=="x"?"y":"x",k=A==="y"?"height":"width",R=Up(v),w=g.x+g.width/2-E.width/2,I=g.y+g.height/2-E.height/2,C=g[k]/2-E[k]/2;switch(R){case"top":T={x:w,y:g.y-E.height};break;case"bottom":T={x:w,y:g.y+g.height};break;case"right":T={x:g.x+g.width,y:I};break;case"left":T={x:g.x-E.width,y:I};break;default:T={x:g.x,y:g.y}}switch(v.split("-")[1]){case"start":T[A]-=C;break;case"end":T[A]+=C}return T})((function({anchor:g,floating:E}){return{anchor:(function(v,T){var A;let k=v.getBoundingClientRect(),R=(A=T==null?void 0:T.getBoundingClientRect())!=null?A:{x:0,y:0};return{x:k.x-R.x,y:k.y-R.y,width:k.width,height:k.height}})(g,E.offsetParent),floating:{x:0,y:0,width:E.offsetWidth,height:E.offsetHeight}}})({anchor:u,floating:c}),m);return{x:p,y:b}})({anchor:this.anchorElement,floating:this,placement:"top-start"});e!=null||(e=this.offsetWidth);let a=un(this).getBoundingClientRect(),r=a.width-t-e,n=a.height-i-this.offsetHeight,{style:s}=X(this,vn);s.setProperty("position","absolute"),s.setProperty("right",`${Math.max(0,r)}px`),s.setProperty("--_menu-bottom",`${n}px`);let o=getComputedStyle(this),l=s.getPropertyValue("--_menu-bottom")===o.bottom?n:parseFloat(o.bottom),d=a.height-l-parseFloat(o.marginBottom);this.style.setProperty("--_menu-max-height",`${d}px`)},Ro=new WeakSet,mu=function(e){let t=this.querySelector('[role="menuitem"][aria-haspopup][aria-expanded="true"]'),i=t==null?void 0:t.querySelector('[role="menu"]'),{style:a}=X(this,vn);if(e||a.setProperty("--media-menu-transition-in","none"),i){let r=i.offsetHeight,n=Math.max(i.offsetWidth,t.offsetWidth);this.style.setProperty("min-width",`${n}px`),this.style.setProperty("min-height",`${r}px`),he(this,ir,En).call(this,n)}else this.style.removeProperty("min-width"),this.style.removeProperty("min-height"),he(this,ir,En).call(this);a.removeProperty("--media-menu-transition-in")},pu=new WeakSet,uv=function(e){var t;if(e.stopPropagation(),e.composedPath().includes(X(this,vu,cv))){(t=X(this,da))==null||t.focus(),this.hidden=!0;return}let i=he(this,bn,Co).call(this,e);!i||i.hasAttribute("disabled")||(he(this,gn,Do).call(this,i),this.handleSelect(e))},vu=new WeakSet,cv=function(){var e;return(e=this.shadowRoot.querySelector('slot[name="header"]').assignedElements({flatten:!0}))==null?void 0:e.find(t=>t.matches('button[part~="back"]'))},Eu=new WeakSet,hv=function(e){if(e.target===this)return;he(this,bu,mv).call(this);let t=Array.from(this.querySelectorAll('[role="menuitem"][aria-haspopup]'));for(let i of t)i.invokeTargetElement!=e.target&&(e.newState!="open"||i.getAttribute("aria-expanded")!="true"||i.invokeTargetElement.hidden||i.invokeTargetElement.dispatchEvent(new Yd({relatedTarget:i})));for(let i of t)i.setAttribute("aria-expanded",`${!i.submenuElement.hidden}`);he(this,Ro,mu).call(this,!0)},bu=new WeakSet,mv=function(){let e=this.querySelector('[role="menuitem"] > [role="menu"]:not([hidden])');this.container.classList.toggle("has-expanded",!!e)},gu=new WeakSet,pv=function(e){var t;Xt(this,e.relatedTarget)||(X(this,ua)&&((t=X(this,da))==null||t.focus()),X(this,Ti)&&X(this,Ti)!==e.relatedTarget&&!this.hidden&&(this.hidden=!0))},fu=new WeakSet,vv=function(e){var t,i,a,r,n;let{key:s,ctrlKey:o,altKey:l,metaKey:d}=e;if(!o&&!l&&!d&&this.keysUsed.includes(s))if(e.preventDefault(),e.stopPropagation(),s==="Tab"){if(X(this,ua)){this.hidden=!0;return}e.shiftKey?(i=(t=this.previousElementSibling)==null?void 0:t.focus)==null||i.call(t):(r=(a=this.nextElementSibling)==null?void 0:a.focus)==null||r.call(a),this.blur()}else s==="Escape"?((n=X(this,da))==null||n.focus(),X(this,ua)&&(this.hidden=!0)):s==="Enter"||s===" "?this.handleSelect(e):this.handleMove(e)},bn=new WeakSet,Co=function(e){return e.composedPath().find(t=>["menuitemradio","menuitemcheckbox"].includes(t.role))},_u=new WeakSet,Ev=function(){return this.items.find(e=>e.tabIndex===0)},gn=new WeakSet,Do=function(e){for(let t of this.items)t.tabIndex=t===e?0:-1},Lo=new WeakSet,yu=function(e,t){let i=[...this.checkedItems];e.type==="radio"&&this.radioGroupItems.forEach(a=>a.checked=!1),t?e.checked=!e.checked:e.checked=!0,this.checkedItems.some((a,r)=>a!=i[r])&&this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))},ai.template=Bp,_.customElements.get("media-chrome-menu")||_.customElements.define("media-chrome-menu",ai);var jd=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Wt=(e,t,i)=>(jd(e,t,"read from private field"),i?i.call(e):t.get(e)),ri=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Qd=(e,t,i,a)=>(jd(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),Ht=(e,t,i)=>(jd(e,t,"access private method"),i);let Wp=W.createElement("template");Wp.innerHTML=`
  <style>
    :host {
      transition: var(--media-menu-item-transition,
        background .15s linear,
        opacity .2s ease-in-out
      );
      outline: var(--media-menu-item-outline, 0);
      outline-offset: var(--media-menu-item-outline-offset, -1px);
      cursor: var(--media-cursor, pointer);
      display: flex;
      align-items: center;
      align-self: stretch;
      justify-self: stretch;
      white-space: nowrap;
      white-space-collapse: collapse;
      text-wrap: nowrap;
      padding: .4em .8em .4em 1em;
    }

    :host(:focus-visible) {
      box-shadow: var(--media-menu-item-focus-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
      outline: var(--media-menu-item-hover-outline, 0);
      outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
    }

    :host(:hover) {
      cursor: var(--media-cursor, pointer);
      background: var(--media-menu-item-hover-background, rgb(92 92 102 / .5));
      outline: var(--media-menu-item-hover-outline);
      outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
    }

    :host([aria-checked="true"]) {
      background: var(--media-menu-item-checked-background);
    }

    :host([hidden]) {
      display: none;
    }

    :host([disabled]) {
      pointer-events: none;
      color: rgba(255, 255, 255, .3);
    }

    slot:not([name]) {
      width: 100%;
    }

    slot:not([name="submenu"]) {
      display: inline-flex;
      align-items: center;
      transition: inherit;
      opacity: var(--media-menu-item-opacity, 1);
    }

    slot[name="description"] {
      justify-content: end;
    }

    slot[name="description"] > span {
      display: inline-block;
      margin-inline: 1em .2em;
      max-width: var(--media-menu-item-description-max-width, 100px);
      text-overflow: ellipsis;
      overflow: hidden;
      font-size: .8em;
      font-weight: 400;
      text-align: right;
      position: relative;
      top: .04em;
    }

    slot[name="checked-indicator"] {
      display: none;
    }

    :host(:is([role="menuitemradio"],[role="menuitemcheckbox"])) slot[name="checked-indicator"] {
      display: var(--media-menu-item-checked-indicator-display, inline-block);
    }

    
    svg, img, ::slotted(svg), ::slotted(img) {
      height: var(--media-menu-item-icon-height, var(--media-control-height, 24px));
      fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
      display: block;
    }

    
    [part~="indicator"],
    ::slotted([part~="indicator"]) {
      fill: var(--media-menu-item-indicator-fill,
        var(--media-icon-color, var(--media-primary-color, rgb(238 238 238))));
      height: var(--media-menu-item-indicator-height, 1.25em);
      margin-right: .5ch;
    }

    [part~="checked-indicator"] {
      visibility: hidden;
    }

    :host([aria-checked="true"]) [part~="checked-indicator"] {
      visibility: visible;
    }
  </style>
  <slot name="checked-indicator">
    <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
      <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
    </svg>
  </slot>
  <slot name="prefix"></slot>
  <slot></slot>
  <slot name="description"></slot>
  <slot name="suffix"></slot>
  <slot name="submenu"></slot>
`;let st={TYPE:"type",VALUE:"value",CHECKED:"checked",DISABLED:"disabled"};class ho extends _.HTMLElement{constructor(){super(),ri(this,Tu),ri(this,Au),ri(this,ku),ri(this,ar),ri(this,wu),ri(this,Oo),ri(this,Mo,!1),ri(this,fn,void 0),ri(this,qt,()=>{var t,i;this.setAttribute("submenusize",`${this.submenuElement.items.length}`);let a=this.shadowRoot.querySelector('slot[name="description"]'),r=(t=this.submenuElement.checkedItems)==null?void 0:t[0],n=(i=r==null?void 0:r.dataset.description)!=null?i:r==null?void 0:r.text,s=W.createElement("span");s.textContent=n!=null?n:"",a.replaceChildren(s)}),this.shadowRoot||(this.attachShadow({mode:"open"}),this.shadowRoot.append(this.constructor.template.content.cloneNode(!0))),this.shadowRoot.addEventListener("slotchange",this)}static get observedAttributes(){return[st.TYPE,st.DISABLED,st.CHECKED,st.VALUE]}enable(){this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1"),cn(this)&&!this.hasAttribute("aria-checked")&&this.setAttribute("aria-checked","false"),this.addEventListener("click",this),this.addEventListener("keydown",this)}disable(){this.removeAttribute("tabindex"),this.removeEventListener("click",this),this.removeEventListener("keydown",this),this.removeEventListener("keyup",this)}handleEvent(t){switch(t.type){case"slotchange":Ht(this,Tu,bv).call(this,t);break;case"click":this.handleClick(t);break;case"keydown":Ht(this,wu,_v).call(this,t);break;case"keyup":Ht(this,ar,_n).call(this,t)}}attributeChangedCallback(t,i,a){t===st.CHECKED&&cn(this)&&!Wt(this,Mo)?this.setAttribute("aria-checked",a!=null?"true":"false"):t===st.TYPE&&a!==i?this.role="menuitem"+a:t===st.DISABLED&&a!==i&&(a==null?this.enable():this.disable())}connectedCallback(){this.hasAttribute(st.DISABLED)||this.enable(),this.role="menuitem"+this.type,Qd(this,fn,(function t(i,a){if(!i)return null;let{host:r}=i.getRootNode();return!a&&r?t(i,r):a!=null&&a.items?a:t(a,a==null?void 0:a.parentNode)})(this,this.parentNode)),Ht(this,Oo,Su).call(this)}disconnectedCallback(){this.disable(),Ht(this,Oo,Su).call(this),Qd(this,fn,null)}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(t){this.setAttribute("invoketarget",`${t}`)}get invokeTargetElement(){var t;return this.invokeTarget?(t=Kn(this))==null?void 0:t.querySelector(`#${this.invokeTarget}`):this.submenuElement}get submenuElement(){return this.shadowRoot.querySelector('slot[name="submenu"]').assignedElements({flatten:!0})[0]}get type(){var t;return(t=this.getAttribute(st.TYPE))!=null?t:""}set type(t){this.setAttribute(st.TYPE,`${t}`)}get value(){var t;return(t=this.getAttribute(st.VALUE))!=null?t:this.text}set value(t){this.setAttribute(st.VALUE,t)}get text(){var t;return((t=this.textContent)!=null?t:"").trim()}get checked(){if(cn(this))return this.getAttribute("aria-checked")==="true"}set checked(t){cn(this)&&(Qd(this,Mo,!0),this.setAttribute("aria-checked",t?"true":"false"),t?this.part.add("checked"):this.part.remove("checked"))}handleClick(t){!cn(this)&&this.invokeTargetElement&&Xt(this,t.target)&&this.invokeTargetElement.dispatchEvent(new Yd({relatedTarget:this}))}get keysUsed(){return["Enter"," "]}}function cn(e){return e.type==="radio"||e.type==="checkbox"}Mo=new WeakMap,fn=new WeakMap,Tu=new WeakSet,bv=function(e){let t=e.target;if(!(t!=null&&t.name))for(let i of t.assignedNodes({flatten:!0}))i instanceof Text&&i.textContent.trim()===""&&i.remove();t.name==="submenu"&&(this.submenuElement?Ht(this,Au,gv).call(this):Ht(this,ku,fv).call(this))},Au=new WeakSet,gv=async function(){this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",`${!this.submenuElement.hidden}`),this.submenuElement.addEventListener("change",Wt(this,qt)),this.submenuElement.addEventListener("addmenuitem",Wt(this,qt)),this.submenuElement.addEventListener("removemenuitem",Wt(this,qt)),Wt(this,qt).call(this)},ku=new WeakSet,fv=function(){this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"),this.submenuElement.removeEventListener("change",Wt(this,qt)),this.submenuElement.removeEventListener("addmenuitem",Wt(this,qt)),this.submenuElement.removeEventListener("removemenuitem",Wt(this,qt)),Wt(this,qt).call(this)},qt=new WeakMap,ar=new WeakSet,_n=function(e){let{key:t}=e;if(!this.keysUsed.includes(t))return void this.removeEventListener("keyup",Ht(this,ar,_n));this.handleClick(e)},wu=new WeakSet,_v=function(e){let{metaKey:t,altKey:i,key:a}=e;if(t||i||!this.keysUsed.includes(a))return void this.removeEventListener("keyup",Ht(this,ar,_n));this.addEventListener("keyup",Ht(this,ar,_n),{once:!0})},Oo=new WeakSet,Su=function(){var e;let t=(e=Wt(this,fn))==null?void 0:e.radioGroupItems;if(!t)return;let i=t.filter(a=>a.getAttribute("aria-checked")==="true").pop();for(let a of(i||(i=t[0]),t))a.setAttribute("aria-checked","false");i==null||i.setAttribute("aria-checked","true")},ho.template=Wp,_.customElements.get("media-chrome-menu-item")||_.customElements.define("media-chrome-menu-item",ho);let Hp=W.createElement("template");Hp.innerHTML=ai.template.innerHTML+`
  <style>
    :host {
      --_menu-bg: rgb(20 20 30 / .8);
      background: var(--media-settings-menu-background,
          var(--media-menu-background,
            var(--media-control-background,
              var(--media-secondary-color, var(--_menu-bg)))));
      min-width: var(--media-settings-menu-min-width, 170px);
      border-radius: 2px 2px 0 0;
      overflow: hidden;
    }

    @-moz-document url-prefix() {
      :host{
        --_menu-bg: rgb(20 20 30);
      }
    }

    :host([role="menu"]) {
      
      justify-content: end;
    }

    slot:not([name]) {
      justify-content: var(--media-settings-menu-justify-content);
      flex-direction: var(--media-settings-menu-flex-direction, column);
      overflow: visible;
    }

    #container.has-expanded {
      --media-settings-menu-item-opacity: 0;
    }
  </style>
`;class Vp extends ai{get anchorElement(){return this.anchor!=="auto"?super.anchorElement:at(this).querySelector("media-settings-menu-button")}}Vp.template=Hp,_.customElements.get("media-settings-menu")||_.customElements.define("media-settings-menu",Vp);let mo=W.createElement("template");mo.innerHTML=ho.template.innerHTML+`
  <style>
    slot:not([name="submenu"]) {
      opacity: var(--media-settings-menu-item-opacity, var(--media-menu-item-opacity));
    }

    :host([aria-expanded="true"]:hover) {
      background: transparent;
    }
  </style>
`,(yv=mo.content)!=null&&yv.querySelector&&(mo.content.querySelector('slot[name="suffix"]').innerHTML=`
    <svg aria-hidden="true" viewBox="0 0 20 24">
      <path d="m8.12 17.585-.742-.669 4.2-4.665-4.2-4.666.743-.669 4.803 5.335-4.803 5.334Z"/>
    </svg>
  `);class Fp extends ho{}Fp.template=mo,_.customElements.get("media-settings-menu-item")||_.customElements.define("media-settings-menu-item",Fp);class ja extends Ze{connectedCallback(){super.connectedCallback(),this.invokeTargetElement&&this.setAttribute("aria-haspopup","menu")}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(t){this.setAttribute("invoketarget",`${t}`)}get invokeTargetElement(){var t;return this.invokeTarget?(t=Kn(this))==null?void 0:t.querySelector(`#${this.invokeTarget}`):null}handleClick(){var t;(t=this.invokeTargetElement)==null||t.dispatchEvent(new Yd({relatedTarget:this}))}}_.customElements.get("media-chrome-menu-button")||_.customElements.define("media-chrome-menu-button",ja);let qp=W.createElement("template");qp.innerHTML=`
  <style>
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon">
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
    </svg>
  </slot>
`;class qf extends ja{static get observedAttributes(){return[...super.observedAttributes,"target"]}constructor(){super({slotTemplate:qp,tooltipContent:P("Settings")})}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",P("settings"))}get invokeTargetElement(){return this.invokeTarget!=null?super.invokeTargetElement:at(this).querySelector("media-settings-menu")}}_.customElements.get("media-settings-menu-button")||_.customElements.define("media-settings-menu-button",qf);var Zd=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Kp=(e,t,i)=>(Zd(e,t,"read from private field"),i?i.call(e):t.get(e)),po=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},zd=(e,t,i,a)=>(Zd(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),vo=(e,t,i)=>(Zd(e,t,"access private method"),i);class Kf extends ai{constructor(){super(...arguments),po(this,xo),po(this,Po),po(this,yn,[]),po(this,No,void 0)}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_AUDIO_TRACK_LIST,h.MEDIA_AUDIO_TRACK_ENABLED,h.MEDIA_AUDIO_TRACK_UNAVAILABLE]}attributeChangedCallback(t,i,a){if(super.attributeChangedCallback(t,i,a),t===h.MEDIA_AUDIO_TRACK_ENABLED&&i!==a)this.value=a;else if(t===h.MEDIA_AUDIO_TRACK_LIST&&i!==a){var r;zd(this,yn,(r=a!=null?a:"")==null?void 0:r.split(/\s+/).map(fb)),vo(this,xo,Iu).call(this)}}connectedCallback(){super.connectedCallback(),this.addEventListener("change",vo(this,Po,Ru))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",vo(this,Po,Ru))}get anchorElement(){var t;return this.anchor!=="auto"?super.anchorElement:(t=at(this))==null?void 0:t.querySelector("media-audio-track-menu-button")}get mediaAudioTrackList(){return Kp(this,yn)}set mediaAudioTrackList(t){zd(this,yn,t),vo(this,xo,Iu).call(this)}get mediaAudioTrackEnabled(){var t;return(t=ue(this,h.MEDIA_AUDIO_TRACK_ENABLED))!=null?t:""}set mediaAudioTrackEnabled(t){ce(this,h.MEDIA_AUDIO_TRACK_ENABLED,t)}}yn=new WeakMap,No=new WeakMap,xo=new WeakSet,Iu=function(){if(Kp(this,No)===JSON.stringify(this.mediaAudioTrackList))return;zd(this,No,JSON.stringify(this.mediaAudioTrackList));let e=this.mediaAudioTrackList;for(let t of(this.defaultSlot.textContent="",e)){let i=Ga({type:"radio",text:this.formatMenuItemText(t.label,t),value:`${t.id}`,checked:t.enabled});i.prepend(na(this,"checked-indicator")),this.defaultSlot.append(i)}},Po=new WeakSet,Ru=function(){if(this.value==null)return;let e=new _.CustomEvent(N.MEDIA_AUDIO_TRACK_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},_.customElements.get("media-audio-track-menu")||_.customElements.define("media-audio-track-menu",Kf);let $f=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M11 17H9.5V7H11v10Zm-3-3H6.5v-4H8v4Zm6-5h-1.5v6H14V9Zm3 7h-1.5V8H17v8Z"/>
  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/>
</svg>`,$p=W.createElement("template");$p.innerHTML=`
  <style>
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon">${$f}</slot>
`;class Yf extends ja{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_AUDIO_TRACK_ENABLED,h.MEDIA_AUDIO_TRACK_UNAVAILABLE]}constructor(){super({slotTemplate:$p,tooltipContent:P("Audio")})}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",P("Audio"))}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a)}get invokeTargetElement(){var t;return this.invokeTarget!=null?super.invokeTargetElement:(t=at(this))==null?void 0:t.querySelector("media-audio-track-menu")}get mediaAudioTrackEnabled(){var t;return(t=ue(this,h.MEDIA_AUDIO_TRACK_ENABLED))!=null?t:""}set mediaAudioTrackEnabled(t){ce(this,h.MEDIA_AUDIO_TRACK_ENABLED,t)}}_.customElements.get("media-audio-track-menu-button")||_.customElements.define("media-audio-track-menu-button",Yf);var Xd=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Gf=(e,t,i)=>(Xd(e,t,"read from private field"),i?i.call(e):t.get(e)),Jd=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},jf=(e,t,i,a)=>(Xd(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),eu=(e,t,i)=>(Xd(e,t,"access private method"),i);let Qf=`
  <svg aria-hidden="true" viewBox="0 0 26 24" part="captions-indicator indicator">
    <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
  </svg>`,Yp=W.createElement("template");Yp.innerHTML=ai.template.innerHTML+`
  <slot name="captions-indicator" hidden>${Qf}</slot>`;class Gp extends ai{constructor(){super(...arguments),Jd(this,Cu),Jd(this,Bo),Jd(this,Uo,void 0)}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_SUBTITLES_LIST,h.MEDIA_SUBTITLES_SHOWING]}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_SUBTITLES_LIST&&i!==a?eu(this,Cu,Tv).call(this):t===h.MEDIA_SUBTITLES_SHOWING&&i!==a&&(this.value=a)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",eu(this,Bo,Du))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",eu(this,Bo,Du))}get anchorElement(){return this.anchor!=="auto"?super.anchorElement:at(this).querySelector("media-captions-menu-button")}get mediaSubtitlesList(){return jp(this,h.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(t){Qp(this,h.MEDIA_SUBTITLES_LIST,t)}get mediaSubtitlesShowing(){return jp(this,h.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(t){Qp(this,h.MEDIA_SUBTITLES_SHOWING,t)}}Uo=new WeakMap,Cu=new WeakSet,Tv=function(){var e;if(Gf(this,Uo)===JSON.stringify(this.mediaSubtitlesList))return;jf(this,Uo,JSON.stringify(this.mediaSubtitlesList)),this.defaultSlot.textContent="";let t=!this.value,i=Ga({type:"radio",text:this.formatMenuItemText("Off"),value:"off",checked:t});for(let a of(i.prepend(na(this,"checked-indicator")),this.defaultSlot.append(i),this.mediaSubtitlesList)){let r=Ga({type:"radio",text:this.formatMenuItemText(a.label,a),value:Dl(a),checked:this.value==Dl(a)});r.prepend(na(this,"checked-indicator")),((e=a.kind)!=null?e:"subs")==="captions"&&r.append(na(this,"captions-indicator")),this.defaultSlot.append(r)}},Bo=new WeakSet,Du=function(){let e=this.mediaSubtitlesShowing,t=this.getAttribute(h.MEDIA_SUBTITLES_SHOWING),i=this.value!==t;if(e!=null&&e.length&&i&&this.dispatchEvent(new _.CustomEvent(N.MEDIA_DISABLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:e})),!this.value||!i)return;let a=new _.CustomEvent(N.MEDIA_SHOW_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)},Gp.template=Yp;let jp=(e,t)=>{let i=e.getAttribute(t);return i?jn(i):[]},Qp=(e,t,i)=>{if(!(i!=null&&i.length))return void e.removeAttribute(t);let a=wr(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};_.customElements.get("media-captions-menu")||_.customElements.define("media-captions-menu",Gp);var Zf=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},zf=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},Xf=(e,t,i,a)=>(Zf(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i);let Jf=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,e1=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,Zp=W.createElement("template");Zp.innerHTML=`
  <style>
    :host([aria-checked="true"]) slot[name=off] {
      display: none !important;
    }

    
    :host(:not([aria-checked="true"])) slot[name=on] {
      display: none !important;
    }

    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>

  <slot name="icon">
    <slot name="on">${Jf}</slot>
    <slot name="off">${e1}</slot>
  </slot>
`;let zp=e=>{e.setAttribute("aria-checked",Ih(e).toString())};class t1 extends ja{constructor(t={}){super({slotTemplate:Zp,tooltipContent:P("Captions"),...t}),zf(this,Lu,void 0),Xf(this,Lu,!1)}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_SUBTITLES_LIST,h.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",P("closed captions")),zp(this)}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_SUBTITLES_SHOWING&&zp(this)}get invokeTargetElement(){var t;return this.invokeTarget!=null?super.invokeTargetElement:(t=at(this))==null?void 0:t.querySelector("media-captions-menu")}get mediaSubtitlesList(){return Xp(this,h.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(t){Jp(this,h.MEDIA_SUBTITLES_LIST,t)}get mediaSubtitlesShowing(){return Xp(this,h.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(t){Jp(this,h.MEDIA_SUBTITLES_SHOWING,t)}}Lu=new WeakMap;let Xp=(e,t)=>{let i=e.getAttribute(t);return i?jn(i):[]},Jp=(e,t,i)=>{if(!(i!=null&&i.length))return void e.removeAttribute(t);let a=wr(i);e.getAttribute(t)!==a&&e.setAttribute(t,a)};_.customElements.get("media-captions-menu-button")||_.customElements.define("media-captions-menu-button",t1);var ev=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},Eo=(e,t,i)=>(ev(e,t,"read from private field"),i?i.call(e):t.get(e)),tu=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},hn=(e,t,i)=>(ev(e,t,"access private method"),i);let iu={RATES:"rates"};class i1 extends ai{constructor(){super(),tu(this,Tn),tu(this,Ho),tu(this,rr,new Gn(this,iu.RATES,{defaultValue:fm})),hn(this,Tn,Wo).call(this)}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PLAYBACK_RATE,iu.RATES]}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_PLAYBACK_RATE&&i!=a?this.value=a:t===iu.RATES&&i!=a&&(Eo(this,rr).value=a,hn(this,Tn,Wo).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",hn(this,Ho,Mu))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",hn(this,Ho,Mu))}get anchorElement(){return this.anchor!=="auto"?super.anchorElement:at(this).querySelector("media-playback-rate-menu-button")}get rates(){return Eo(this,rr)}set rates(t){t?Array.isArray(t)&&(Eo(this,rr).value=t.join(" ")):Eo(this,rr).value="",hn(this,Tn,Wo).call(this)}get mediaPlaybackRate(){return de(this,h.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(t){ve(this,h.MEDIA_PLAYBACK_RATE,t)}}rr=new WeakMap,Tn=new WeakSet,Wo=function(){for(let e of(this.defaultSlot.textContent="",this.rates)){let t=Ga({type:"radio",text:this.formatMenuItemText(`${e}x`,e),value:e,checked:this.mediaPlaybackRate==e});t.prepend(na(this,"checked-indicator")),this.defaultSlot.append(t)}},Ho=new WeakSet,Mu=function(){if(!this.value)return;let e=new _.CustomEvent(N.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},_.customElements.get("media-playback-rate-menu")||_.customElements.define("media-playback-rate-menu",i1);var a1=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},bo=(e,t,i)=>(a1(e,t,"read from private field"),i?i.call(e):t.get(e)),r1=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)};let au={RATES:"rates"},n1=[1,1.2,1.5,1.7,2],tv=W.createElement("template");tv.innerHTML=`
  <style>
    :host {
      min-width: 5ch;
      padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
    }
    
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon"></slot>
`;class s1 extends ja{constructor(t={}){super({slotTemplate:tv,tooltipContent:P("Playback rate"),...t}),r1(this,nr,new Gn(this,au.RATES,{defaultValue:n1})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML="1x"}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_PLAYBACK_RATE,au.RATES]}attributeChangedCallback(t,i,a){if(super.attributeChangedCallback(t,i,a),t===au.RATES&&(bo(this,nr).value=a),t===h.MEDIA_PLAYBACK_RATE){let r=a?+a:Number.NaN,n=Number.isNaN(r)?1:r;this.container.innerHTML=`${n}x`,this.setAttribute("aria-label",P("Playback rate {playbackRate}",{playbackRate:n}))}}get invokeTargetElement(){return this.invokeTarget!=null?super.invokeTargetElement:at(this).querySelector("media-playback-rate-menu")}get rates(){return bo(this,nr)}set rates(t){t?Array.isArray(t)&&(bo(this,nr).value=t.join(" ")):bo(this,nr).value=""}get mediaPlaybackRate(){return de(this,h.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(t){ve(this,h.MEDIA_PLAYBACK_RATE,t)}}nr=new WeakMap,_.customElements.get("media-playback-rate-menu-button")||_.customElements.define("media-playback-rate-menu-button",s1);var ru=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)},mn=(e,t,i)=>(ru(e,t,"read from private field"),i?i.call(e):t.get(e)),go=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},iv=(e,t,i,a)=>(ru(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),Qa=(e,t,i)=>(ru(e,t,"access private method"),i);class o1 extends ai{constructor(){super(...arguments),go(this,or),go(this,Vo),go(this,An,[]),go(this,sr,{})}static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_RENDITION_LIST,h.MEDIA_RENDITION_SELECTED,h.MEDIA_RENDITION_UNAVAILABLE,h.MEDIA_HEIGHT]}attributeChangedCallback(t,i,a){super.attributeChangedCallback(t,i,a),t===h.MEDIA_RENDITION_SELECTED&&i!==a?(this.value=a!=null?a:"auto",Qa(this,or,kn).call(this)):t===h.MEDIA_RENDITION_LIST&&i!==a?(iv(this,An,a==null?void 0:a.split(/\s+/).map(bb)),Qa(this,or,kn).call(this)):t===h.MEDIA_HEIGHT&&i!==a&&Qa(this,or,kn).call(this)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",Qa(this,Vo,Ou))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",Qa(this,Vo,Ou))}get anchorElement(){return this.anchor!=="auto"?super.anchorElement:at(this).querySelector("media-rendition-menu-button")}get mediaRenditionList(){return mn(this,An)}set mediaRenditionList(t){iv(this,An,t),Qa(this,or,kn).call(this)}get mediaRenditionSelected(){return ue(this,h.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(t){ce(this,h.MEDIA_RENDITION_SELECTED,t)}get mediaHeight(){return de(this,h.MEDIA_HEIGHT)}set mediaHeight(t){ve(this,h.MEDIA_HEIGHT,t)}}An=new WeakMap,sr=new WeakMap,or=new WeakSet,kn=function(){if(mn(this,sr).mediaRenditionList===JSON.stringify(this.mediaRenditionList)&&mn(this,sr).mediaHeight===this.mediaHeight)return;mn(this,sr).mediaRenditionList=JSON.stringify(this.mediaRenditionList),mn(this,sr).mediaHeight=this.mediaHeight;let e=this.mediaRenditionList.sort((r,n)=>n.height-r.height);for(let r of e)r.selected=r.id===this.mediaRenditionSelected;this.defaultSlot.textContent="";let t=!this.mediaRenditionSelected;for(let r of e){let n=Ga({type:"radio",text:this.formatMenuItemText(`${Math.min(r.width,r.height)}p`,r),value:`${r.id}`,checked:r.selected&&!t});n.prepend(na(this,"checked-indicator")),this.defaultSlot.append(n)}let i=Ga({type:"radio",text:t?this.formatMenuItemText(`Auto (${this.mediaHeight}p)`):this.formatMenuItemText("Auto"),value:"auto",checked:t}),a=this.mediaHeight>0?`Auto (${this.mediaHeight}p)`:"Auto";i.dataset.description=a,i.prepend(na(this,"checked-indicator")),this.defaultSlot.append(i)},Vo=new WeakSet,Ou=function(){if(this.value==null)return;let e=new _.CustomEvent(N.MEDIA_RENDITION_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(e)},_.customElements.get("media-rendition-menu")||_.customElements.define("media-rendition-menu",o1);let l1=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M13.5 2.5h2v6h-2v-2h-11v-2h11v-2Zm4 2h4v2h-4v-2Zm-12 4h2v6h-2v-2h-3v-2h3v-2Zm4 2h12v2h-12v-2Zm1 4h2v6h-2v-2h-8v-2h8v-2Zm4 2h7v2h-7v-2Z" />
</svg>`,av=W.createElement("template");av.innerHTML=`
  <style>
    :host([aria-expanded="true"]) slot[name=tooltip] {
      display: none;
    }
  </style>
  <slot name="icon">${l1}</slot>
`;class d1 extends ja{static get observedAttributes(){return[...super.observedAttributes,h.MEDIA_RENDITION_SELECTED,h.MEDIA_RENDITION_UNAVAILABLE,h.MEDIA_HEIGHT]}constructor(){super({slotTemplate:av,tooltipContent:P("Quality")})}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",P("quality"))}get invokeTargetElement(){return this.invokeTarget!=null?super.invokeTargetElement:at(this).querySelector("media-rendition-menu")}get mediaRenditionSelected(){return ue(this,h.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(t){ce(this,h.MEDIA_RENDITION_SELECTED,t)}get mediaHeight(){return de(this,h.MEDIA_HEIGHT)}set mediaHeight(t){ve(this,h.MEDIA_HEIGHT,t)}}_.customElements.get("media-rendition-menu-button")||_.customElements.define("media-rendition-menu-button",d1);var rv=e=>{throw TypeError(e)},nu=(e,t,i)=>t.has(e)||rv("Cannot "+i),te=(e,t,i)=>(nu(e,t,"read from private field"),i?i.call(e):t.get(e)),bt=(e,t,i)=>t.has(e)?rv("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,i),Vt=(e,t,i,a)=>(nu(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),we=(e,t,i)=>(nu(e,t,"access private method"),i),fo=class{addEventListener(){}removeEventListener(){}dispatchEvent(e){return!0}};if(typeof DocumentFragment=="undefined"){class e extends fo{}globalThis.DocumentFragment=e}var Za,_o,oa,pn,fi,_i,yi,la,za,yo,gt,Xa,To,Ja,su,nv,Ao,ou,Ft,da,Ti,ko,wo,ua,vn,lu,sv,So,Io,du,uu,ov,cu,lv,hu,dv,er,tr,ir,En,Ro,mu,pu,uv,vu,cv,Eu,hv,bu,mv,gu,pv,fu,vv,bn,Co,_u,Ev,gn,Do,Lo,yu,Mo,fn,Tu,bv,Au,gv,ku,fv,qt,ar,_n,wu,_v,Oo,Su,yv,yn,No,xo,Iu,Po,Ru,Uo,Cu,Tv,Bo,Du,Lu,rr,Tn,Wo,Ho,Mu,nr,An,sr,or,kn,Vo,Ou,Fo,Nu=class extends fo{},u1=class{constructor(e,t={}){bt(this,Fo),Vt(this,Fo,t==null?void 0:t.detail)}get detail(){return te(this,Fo)}initCustomEvent(){}};Fo=new WeakMap;var Av={document:{createElement:function(e,t){return new Nu}},DocumentFragment,customElements:{get(e){},define(e,t,i){},getName:e=>null,upgrade(e){},whenDefined:e=>Promise.resolve(Nu)},CustomEvent:u1,EventTarget:fo,HTMLElement:Nu,HTMLVideoElement:class extends fo{}},kv=typeof window=="undefined"||globalThis.customElements===void 0,Xe=kv?Av:globalThis,xu=kv?Av.document:globalThis.document;function Pu(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function wv(e){return e.replace(/[-_]([a-z])/g,(t,i)=>i.toUpperCase())}function Je(e){if(e==null)return;let t=+e;return Number.isNaN(t)?void 0:t}function Sv(e){let t=(function(i){let a={};for(let r in i)i[r]!=null&&(a[r]=i[r]);return new URLSearchParams(a)})(e).toString();return t?"?"+t:""}var lr,dr,Ke,Iv=(e,t)=>!!e&&!!t&&(!!e.contains(t)||Iv(e,t.getRootNode().host)),Rv="mux.com",Uu=(()=>{try{return"3.4.0"}catch{}return"UNKNOWN"})(),c1=(e,{token:t,customDomain:i=Rv,thumbnailTime:a,programTime:r}={})=>{var n;let s=t==null?a:void 0,{aud:o}=(n=Ea(t))!=null?n:{};if(!(t&&o!=="t"))return`https://image.${i}/${e}/thumbnail.webp${Sv({token:t,time:s,program_time:r})}`},h1=(e,{token:t,customDomain:i=Rv,programStartTime:a,programEndTime:r}={})=>{var n;let{aud:s}=(n=Ea(t))!=null?n:{};if(!(t&&s!=="s"))return`https://image.${i}/${e}/storyboard.vtt${Sv({token:t,format:"webp",program_start_time:a,program_end_time:r})}`},Bu=e=>{if(e){if([ie.LIVE,ie.ON_DEMAND].includes(e))return e;if(e!=null&&e.includes("live"))return ie.LIVE}},m1={crossorigin:"crossOrigin",playsinline:"playsInline"},p1=class{constructor(e,t){bt(this,lr),bt(this,dr),bt(this,Ke,[]),Vt(this,lr,e),Vt(this,dr,t)}[Symbol.iterator](){return te(this,Ke).values()}get length(){return te(this,Ke).length}get value(){var e;return(e=te(this,Ke).join(" "))!=null?e:""}set value(e){var t;e!==this.value&&(Vt(this,Ke,[]),this.add(...(t=e==null?void 0:e.split(" "))!=null?t:[]))}toString(){return this.value}item(e){return te(this,Ke)[e]}values(){return te(this,Ke).values()}keys(){return te(this,Ke).keys()}forEach(e){te(this,Ke).forEach(e)}add(...e){var t,i;e.forEach(a=>{this.contains(a)||te(this,Ke).push(a)}),(this.value!==""||(t=te(this,lr))!=null&&t.hasAttribute(`${te(this,dr)}`))&&(i=te(this,lr))!=null&&i.setAttribute(`${te(this,dr)}`,`${this.value}`)}remove(...e){var t;e.forEach(i=>{te(this,Ke).splice(te(this,Ke).indexOf(i),1)}),(t=te(this,lr))==null||t.setAttribute(`${te(this,dr)}`,`${this.value}`)}contains(e){return te(this,Ke).includes(e)}toggle(e,t){return t!==void 0?t?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,t){this.remove(e),this.add(t)}};lr=new WeakMap,dr=new WeakMap,Ke=new WeakMap;var Cv=`[mux-player ${Uu}]`;function ni(...e){console.warn(Cv,...e)}function ot(...e){console.error(Cv,...e)}function Dv(e){var t;let i=(t=e.message)!=null?t:"";e.context&&(i+=` ${e.context}`),e.file&&(i+=` ${U("Read more: ")}
https://github.com/muxinc/elements/blob/main/errors/${e.file}`),ni(i)}var He={AUTOPLAY:"autoplay",CROSSORIGIN:"crossorigin",LOOP:"loop",MUTED:"muted",PLAYSINLINE:"playsinline",PRELOAD:"preload"},ca={VOLUME:"volume",PLAYBACKRATE:"playbackrate",MUTED:"muted"},Lv=Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}}),v1=yd.filter(e=>e!=="error"),E1=Object.values(He).filter(e=>![He.PLAYSINLINE].includes(e)),b1=Object.values(ca);function wn(e,t){return e.media?e.media.getAttribute(t):e.getAttribute(t)}var Mv=class extends Xe.HTMLElement{static get observedAttributes(){return[...E1,...b1]}constructor(){super()}init(){v1.forEach(e=>{var t;(t=this.media)==null||t.addEventListener(e,i=>{this.dispatchEvent(new Event(i.type))})})}attributeChangedCallback(e,t,i){var a,r;switch(e){case ca.MUTED:this.media&&(this.media.muted=i!=null,this.media.defaultMuted=i!=null);return;case ca.VOLUME:{let n=(a=Je(i))!=null?a:1;this.media&&(this.media.volume=n);return}case ca.PLAYBACKRATE:{let n=(r=Je(i))!=null?r:1;this.media&&(this.media.playbackRate=n,this.media.defaultPlaybackRate=n);return}}}play(){var e,t;return(t=(e=this.media)==null?void 0:e.play())!=null?t:Promise.reject()}pause(){var e;(e=this.media)==null||e.pause()}load(){var e;(e=this.media)==null||e.load()}requestCast(e){var t;return(t=this.media)==null?void 0:t.requestCast(e)}get media(){var e;return(e=this.shadowRoot)==null?void 0:e.querySelector("mux-video")}get audioTracks(){return this.media.audioTracks}get videoTracks(){return this.media.videoTracks}get audioRenditions(){return this.media.audioRenditions}get videoRenditions(){return this.media.videoRenditions}get paused(){var e,t;return(t=(e=this.media)==null?void 0:e.paused)==null||t}get duration(){var e,t;return(t=(e=this.media)==null?void 0:e.duration)!=null?t:NaN}get ended(){var e,t;return(t=(e=this.media)==null?void 0:e.ended)!=null&&t}get buffered(){var e,t;return(t=(e=this.media)==null?void 0:e.buffered)!=null?t:Lv}get seekable(){var e,t;return(t=(e=this.media)==null?void 0:e.seekable)!=null?t:Lv}get readyState(){var e,t;return(t=(e=this.media)==null?void 0:e.readyState)!=null?t:0}get videoWidth(){var e,t;return(t=(e=this.media)==null?void 0:e.videoWidth)!=null?t:0}get videoHeight(){var e,t;return(t=(e=this.media)==null?void 0:e.videoHeight)!=null?t:0}get currentSrc(){var e,t;return(t=(e=this.media)==null?void 0:e.currentSrc)!=null?t:""}get currentTime(){var e,t;return(t=(e=this.media)==null?void 0:e.currentTime)!=null?t:0}set currentTime(e){this.media&&(this.media.currentTime=Number(e))}get volume(){var e,t;return(t=(e=this.media)==null?void 0:e.volume)!=null?t:1}set volume(e){this.media&&(this.media.volume=Number(e))}get playbackRate(){var e,t;return(t=(e=this.media)==null?void 0:e.playbackRate)!=null?t:1}set playbackRate(e){this.media&&(this.media.playbackRate=Number(e))}get defaultPlaybackRate(){var e;return(e=Je(this.getAttribute(ca.PLAYBACKRATE)))!=null?e:1}set defaultPlaybackRate(e){e!=null?this.setAttribute(ca.PLAYBACKRATE,`${e}`):this.removeAttribute(ca.PLAYBACKRATE)}get crossOrigin(){return wn(this,He.CROSSORIGIN)}set crossOrigin(e){this.setAttribute(He.CROSSORIGIN,`${e}`)}get autoplay(){return wn(this,He.AUTOPLAY)!=null}set autoplay(e){e?this.setAttribute(He.AUTOPLAY,typeof e=="string"?e:""):this.removeAttribute(He.AUTOPLAY)}get loop(){return wn(this,He.LOOP)!=null}set loop(e){e?this.setAttribute(He.LOOP,""):this.removeAttribute(He.LOOP)}get muted(){var e,t;return(t=(e=this.media)==null?void 0:e.muted)!=null&&t}set muted(e){this.media&&(this.media.muted=!!e)}get defaultMuted(){return wn(this,He.MUTED)!=null}set defaultMuted(e){e?this.setAttribute(He.MUTED,""):this.removeAttribute(He.MUTED)}get playsInline(){return wn(this,He.PLAYSINLINE)!=null}set playsInline(e){ot("playsInline is set to true by default and is not currently supported as a setter.")}get preload(){return this.media?this.media.preload:this.getAttribute("preload")}set preload(e){["","none","metadata","auto"].includes(e)?this.setAttribute(He.PRELOAD,e):this.removeAttribute(He.PRELOAD)}},g1=`:host {
  --media-control-display: var(--controls);
  --media-loading-indicator-display: var(--loading-indicator);
  --media-dialog-display: var(--dialog);
  --media-play-button-display: var(--play-button);
  --media-live-button-display: var(--live-button);
  --media-seek-backward-button-display: var(--seek-backward-button);
  --media-seek-forward-button-display: var(--seek-forward-button);
  --media-mute-button-display: var(--mute-button);
  --media-captions-button-display: var(--captions-button);
  --media-captions-menu-button-display: var(--captions-menu-button, var(--media-captions-button-display));
  --media-rendition-menu-button-display: var(--rendition-menu-button);
  --media-audio-track-menu-button-display: var(--audio-track-menu-button);
  --media-airplay-button-display: var(--airplay-button);
  --media-pip-button-display: var(--pip-button);
  --media-fullscreen-button-display: var(--fullscreen-button);
  --media-cast-button-display: var(--cast-button, var(--_cast-button-drm-display));
  --media-playback-rate-button-display: var(--playback-rate-button);
  --media-playback-rate-menu-button-display: var(--playback-rate-menu-button);
  --media-volume-range-display: var(--volume-range);
  --media-time-range-display: var(--time-range);
  --media-time-display-display: var(--time-display);
  --media-duration-display-display: var(--duration-display);
  --media-title-display-display: var(--title-display);

  display: inline-block;
  line-height: 0;
  width: 100%;
}

a {
  color: #fff;
  font-size: 0.9em;
  text-decoration: underline;
}

media-theme {
  display: inline-block;
  line-height: 0;
  width: 100%;
  height: 100%;
  direction: ltr;
}

media-poster-image {
  display: inline-block;
  line-height: 0;
  width: 100%;
  height: 100%;
}

media-poster-image:not([src]):not([placeholdersrc]) {
  display: none;
}

::part(top),
[part~='top'] {
  --media-control-display: var(--controls, var(--top-controls));
  --media-play-button-display: var(--play-button, var(--top-play-button));
  --media-live-button-display: var(--live-button, var(--top-live-button));
  --media-seek-backward-button-display: var(--seek-backward-button, var(--top-seek-backward-button));
  --media-seek-forward-button-display: var(--seek-forward-button, var(--top-seek-forward-button));
  --media-mute-button-display: var(--mute-button, var(--top-mute-button));
  --media-captions-button-display: var(--captions-button, var(--top-captions-button));
  --media-captions-menu-button-display: var(
    --captions-menu-button,
    var(--media-captions-button-display, var(--top-captions-menu-button))
  );
  --media-rendition-menu-button-display: var(--rendition-menu-button, var(--top-rendition-menu-button));
  --media-audio-track-menu-button-display: var(--audio-track-menu-button, var(--top-audio-track-menu-button));
  --media-airplay-button-display: var(--airplay-button, var(--top-airplay-button));
  --media-pip-button-display: var(--pip-button, var(--top-pip-button));
  --media-fullscreen-button-display: var(--fullscreen-button, var(--top-fullscreen-button));
  --media-cast-button-display: var(--cast-button, var(--top-cast-button, var(--_cast-button-drm-display)));
  --media-playback-rate-button-display: var(--playback-rate-button, var(--top-playback-rate-button));
  --media-playback-rate-menu-button-display: var(
    --captions-menu-button,
    var(--media-playback-rate-button-display, var(--top-playback-rate-menu-button))
  );
  --media-volume-range-display: var(--volume-range, var(--top-volume-range));
  --media-time-range-display: var(--time-range, var(--top-time-range));
  --media-time-display-display: var(--time-display, var(--top-time-display));
  --media-duration-display-display: var(--duration-display, var(--top-duration-display));
  --media-title-display-display: var(--title-display, var(--top-title-display));
}

::part(center),
[part~='center'] {
  --media-control-display: var(--controls, var(--center-controls));
  --media-play-button-display: var(--play-button, var(--center-play-button));
  --media-live-button-display: var(--live-button, var(--center-live-button));
  --media-seek-backward-button-display: var(--seek-backward-button, var(--center-seek-backward-button));
  --media-seek-forward-button-display: var(--seek-forward-button, var(--center-seek-forward-button));
  --media-mute-button-display: var(--mute-button, var(--center-mute-button));
  --media-captions-button-display: var(--captions-button, var(--center-captions-button));
  --media-captions-menu-button-display: var(
    --captions-menu-button,
    var(--media-captions-button-display, var(--center-captions-menu-button))
  );
  --media-rendition-menu-button-display: var(--rendition-menu-button, var(--center-rendition-menu-button));
  --media-audio-track-menu-button-display: var(--audio-track-menu-button, var(--center-audio-track-menu-button));
  --media-airplay-button-display: var(--airplay-button, var(--center-airplay-button));
  --media-pip-button-display: var(--pip-button, var(--center-pip-button));
  --media-fullscreen-button-display: var(--fullscreen-button, var(--center-fullscreen-button));
  --media-cast-button-display: var(--cast-button, var(--center-cast-button, var(--_cast-button-drm-display)));
  --media-playback-rate-button-display: var(--playback-rate-button, var(--center-playback-rate-button));
  --media-playback-rate-menu-button-display: var(
    --playback-rate-menu-button,
    var(--media-playback-rate-button-display, var(--center-playback-rate-menu-button))
  );
  --media-volume-range-display: var(--volume-range, var(--center-volume-range));
  --media-time-range-display: var(--time-range, var(--center-time-range));
  --media-time-display-display: var(--time-display, var(--center-time-display));
  --media-duration-display-display: var(--duration-display, var(--center-duration-display));
}

::part(bottom),
[part~='bottom'] {
  --media-control-display: var(--controls, var(--bottom-controls));
  --media-play-button-display: var(--play-button, var(--bottom-play-button));
  --media-live-button-display: var(--live-button, var(--bottom-live-button));
  --media-seek-backward-button-display: var(--seek-backward-button, var(--bottom-seek-backward-button));
  --media-seek-forward-button-display: var(--seek-forward-button, var(--bottom-seek-forward-button));
  --media-mute-button-display: var(--mute-button, var(--bottom-mute-button));
  --media-captions-button-display: var(--captions-button, var(--bottom-captions-button));
  --media-captions-menu-button-display: var(
    --captions-menu-button,
    var(--media-captions-button-display, var(--bottom-captions-menu-button))
  );
  --media-rendition-menu-button-display: var(--rendition-menu-button, var(--bottom-rendition-menu-button));
  --media-audio-track-menu-button-display: var(--audio-track-menu-button, var(--bottom-audio-track-menu-button));
  --media-airplay-button-display: var(--airplay-button, var(--bottom-airplay-button));
  --media-pip-button-display: var(--pip-button, var(--bottom-pip-button));
  --media-fullscreen-button-display: var(--fullscreen-button, var(--bottom-fullscreen-button));
  --media-cast-button-display: var(--cast-button, var(--bottom-cast-button, var(--_cast-button-drm-display)));
  --media-playback-rate-button-display: var(--playback-rate-button, var(--bottom-playback-rate-button));
  --media-playback-rate-menu-button-display: var(
    --playback-rate-menu-button,
    var(--media-playback-rate-button-display, var(--bottom-playback-rate-menu-button))
  );
  --media-volume-range-display: var(--volume-range, var(--bottom-volume-range));
  --media-time-range-display: var(--time-range, var(--bottom-time-range));
  --media-time-display-display: var(--time-display, var(--bottom-time-display));
  --media-duration-display-display: var(--duration-display, var(--bottom-duration-display));
  --media-title-display-display: var(--title-display, var(--bottom-title-display));
}

:host([no-tooltips]) {
  --media-tooltip-display: none;
}
`,Sn=new WeakMap,f1=class pE{constructor(t,i){this.element=t,this.type=i,this.element.addEventListener(this.type,this);let a=Sn.get(this.element);a&&a.set(this.type,this)}set(t){if(typeof t=="function")this.handleEvent=t.bind(this.element);else if(typeof t=="object"&&typeof t.handleEvent=="function")this.handleEvent=t.handleEvent.bind(t);else{this.element.removeEventListener(this.type,this);let i=Sn.get(this.element);i&&i.delete(this.type)}}static for(t){Sn.has(t.element)||Sn.set(t.element,new Map);let i=t.attributeName.slice(2),a=Sn.get(t.element);return a&&a.has(i)?a.get(i):new pE(t.element,i)}},Wu=new Map,Ov=new WeakMap,Nv=new WeakMap,xv=class{constructor(e,t,i){this.strings=e,this.values=t,this.processor=i,this.stringsKey=this.strings.join("")}get template(){if(Wu.has(this.stringsKey))return Wu.get(this.stringsKey);{let e=xu.createElement("template"),t=this.strings.length-1;return e.innerHTML=this.strings.reduce((i,a,r)=>i+a+(r<t?`{{ ${r} }}`:""),""),Wu.set(this.stringsKey,e),e}}renderInto(e){var t;let i=this.template;if(Ov.get(e)!==i){Ov.set(e,i);let r=new lo(i,this.values,this.processor);Nv.set(e,r),e instanceof Ya?e.replace(...r.children):e.appendChild(r);return}let a=Nv.get(e);(t=a==null?void 0:a.update)==null||t.call(a,this.values)}},_1={processCallback(e,t,i){var a;if(i)for(let[r,n]of t)r in i&&(function(s,o){(function(l,d){if(l instanceof Et&&d instanceof Element){let u=l.element;return u[l.attributeName]!==d&&(l.element.removeAttributeNS(l.attributeNamespace,l.attributeName),u[l.attributeName]=d),!0}return!1})(s,o)||(function(l,d){if(typeof d=="boolean"&&l instanceof Et){let u=l.attributeNamespace;return d!==l.element.hasAttributeNS(u,l.attributeName)&&(l.booleanValue=d),!0}return!1})(s,o)||s instanceof Et&&s.attributeName.startsWith("on")&&(f1.for(s).set(o),s.element.removeAttributeNS(s.attributeNamespace,s.attributeName),1)||o===!1&&s instanceof Ya&&(s.replace(""),1)||o instanceof xv&&s instanceof Ya&&(o.renderInto(s),1)||o instanceof DocumentFragment&&s instanceof Ya&&(o.childNodes.length&&s.replace(...o.childNodes),1)||(function(l,d){if(l instanceof Et){let u=l.attributeNamespace,c=l.element.getAttributeNS(u,l.attributeName);return String(d)!==c&&(l.value=String(d))}l.value=String(d)})(s,o)})(n,(a=i[r])!=null?a:"")}};function qo(e,...t){return new xv(e,t,_1)}var y1=e=>{let{tokens:t}=e;return t.drm?":host { --_cast-button-drm-display: none; }":""},T1=e=>qo`
  <style>
    ${y1(e)}
    ${g1}
  </style>
  ${w1(e)}
`,A1=e=>{let t=e.hotKeys?`${e.hotKeys}`:"";return Bu(e.streamType)==="live"&&(t+=" noarrowleft noarrowright"),t},k1=Object.values({TOP:"top",CENTER:"center",BOTTOM:"bottom",LAYER:"layer",MEDIA_LAYER:"media-layer",POSTER_LAYER:"poster-layer",VERTICAL_LAYER:"vertical-layer",CENTERED_LAYER:"centered-layer",GESTURE_LAYER:"gesture-layer",CONTROLLER_LAYER:"controller",BUTTON:"button",RANGE:"range",DISPLAY:"display",CONTROL_BAR:"control-bar",MENU_BUTTON:"menu-button",MENU:"menu",OPTION:"option",POSTER:"poster",LIVE:"live",PLAY:"play",PRE_PLAY:"pre-play",SEEK_BACKWARD:"seek-backward",SEEK_FORWARD:"seek-forward",MUTE:"mute",CAPTIONS:"captions",AIRPLAY:"airplay",PIP:"pip",FULLSCREEN:"fullscreen",CAST:"cast",PLAYBACK_RATE:"playback-rate",VOLUME:"volume",TIME:"time",TITLE:"title",AUDIO_TRACK:"audio-track",RENDITION:"rendition"}).join(", "),w1=e=>{var t,i,a,r,n,s,o,l,d,u,c,m,p,b,g,E,v,T,A,k,R,w,I,C,x,F,j,be,Ue,et,Se,Be,$e,Ve,oi;return qo`
  <media-theme
    template="${e.themeTemplate||!1}"
    defaultstreamtype="${(t=e.defaultStreamType)!=null&&t}"
    hotkeys="${A1(e)||!1}"
    nohotkeys="${e.noHotKeys||!e.hasSrc||!1}"
    noautoseektolive="${!!((i=e.streamType)!=null&&i.includes(ie.LIVE))&&e.targetLiveWindow!==0}"
    novolumepref="${e.novolumepref||!1}"
    disabled="${!e.hasSrc||e.isDialogOpen}"
    audio="${(a=e.audio)!=null&&a}"
    style="${(r=(function(ki){let $t="";return Object.entries(ki).forEach(([cr,Ye])=>{Ye!=null&&($t+=`${Pu(cr)}: ${Ye}; `)}),$t?$t.trim():void 0})({"--media-primary-color":e.primaryColor,"--media-secondary-color":e.secondaryColor,"--media-accent-color":e.accentColor}))!=null&&r}"
    defaultsubtitles="${!e.defaultHiddenCaptions}"
    forwardseekoffset="${(n=e.forwardSeekOffset)!=null&&n}"
    backwardseekoffset="${(s=e.backwardSeekOffset)!=null&&s}"
    playbackrates="${(o=e.playbackRates)!=null&&o}"
    defaultshowremainingtime="${(l=e.defaultShowRemainingTime)!=null&&l}"
    defaultduration="${(d=e.defaultDuration)!=null&&d}"
    hideduration="${(u=e.hideDuration)!=null&&u}"
    title="${(c=e.title)!=null&&c}"
    videotitle="${(m=e.videoTitle)!=null&&m}"
    proudlydisplaymuxbadge="${(p=e.proudlyDisplayMuxBadge)!=null&&p}"
    exportparts="${k1}"
    onclose="${e.onCloseErrorDialog}"
    onfocusin="${e.onFocusInErrorDialog}"
  >
    <mux-video
      slot="media"
      target-live-window="${(b=e.targetLiveWindow)!=null&&b}"
      stream-type="${(g=Bu(e.streamType))!=null&&g}"
      crossorigin="${(E=e.crossOrigin)!=null?E:""}"
      playsinline
      autoplay="${(v=e.autoplay)!=null&&v}"
      muted="${(T=e.muted)!=null&&T}"
      loop="${(A=e.loop)!=null&&A}"
      preload="${(k=e.preload)!=null&&k}"
      debug="${(R=e.debug)!=null&&R}"
      prefer-cmcd="${(w=e.preferCmcd)!=null&&w}"
      disable-tracking="${(I=e.disableTracking)!=null&&I}"
      disable-cookies="${(C=e.disableCookies)!=null&&C}"
      prefer-playback="${(x=e.preferPlayback)!=null&&x}"
      start-time="${e.startTime!=null&&e.startTime}"
      beacon-collection-domain="${(F=e.beaconCollectionDomain)!=null&&F}"
      player-init-time="${(j=e.playerInitTime)!=null&&j}"
      player-software-name="${(be=e.playerSoftwareName)!=null&&be}"
      player-software-version="${(Ue=e.playerSoftwareVersion)!=null&&Ue}"
      env-key="${(et=e.envKey)!=null&&et}"
      custom-domain="${(Se=e.customDomain)!=null&&Se}"
      src="${e.src?e.src:!!e.playbackId&&_l(e)}"
      cast-src="${e.src?e.src:!!e.playbackId&&_l(e)}"
      cast-receiver="${(Be=e.castReceiver)!=null&&Be}"
      drm-token="${(Ve=($e=e.tokens)==null?void 0:$e.drm)!=null&&Ve}"
      exportparts="video"
    >
      ${e.storyboard?qo`<track label="thumbnails" default kind="metadata" src="${e.storyboard}" />`:qo``}
      <slot></slot>
    </mux-video>
    <slot name="poster" slot="poster">
      <media-poster-image
        part="poster"
        exportparts="poster, img"
        src="${!!e.poster&&e.poster}"
        placeholdersrc="${(oi=e.placeholder)!=null&&oi}"
      ></media-poster-image>
    </slot>
  </media-theme>
`},Pv=e=>e.charAt(0).toUpperCase()+e.slice(1),S1=(e,t=!1)=>{var i,a;if(e.muxCode){let r=Pv((i=e.errorCategory)!=null?i:"video"),n=xn((a=e.errorCategory)!=null?a:le.VIDEO);if(e.muxCode===H.NETWORK_OFFLINE)return U("Your device appears to be offline",t);if(e.muxCode===H.NETWORK_TOKEN_EXPIRED)return U("{category} URL has expired",t).format({category:r});if([H.NETWORK_TOKEN_SUB_MISMATCH,H.NETWORK_TOKEN_AUD_MISMATCH,H.NETWORK_TOKEN_AUD_MISSING,H.NETWORK_TOKEN_MALFORMED].includes(e.muxCode))return U("{category} URL is formatted incorrectly",t).format({category:r});if(e.muxCode===H.NETWORK_TOKEN_MISSING)return U("Invalid {categoryName} URL",t).format({categoryName:n});if(e.muxCode===H.NETWORK_NOT_FOUND)return U("{category} does not exist",t).format({category:r});if(e.muxCode===H.NETWORK_NOT_READY)return U("{category} is not currently available",t).format({category:r})}if(e.code){if(e.code===L.MEDIA_ERR_NETWORK)return U("Network Error",t);if(e.code===L.MEDIA_ERR_DECODE)return U("Media Error",t);if(e.code===L.MEDIA_ERR_SRC_NOT_SUPPORTED)return U("Source Not Supported",t)}return U("Error",t)},I1=(e,t=!1)=>{var i,a;if(e.muxCode){let r=Pv((i=e.errorCategory)!=null?i:"video"),n=xn((a=e.errorCategory)!=null?a:le.VIDEO);return e.muxCode===H.NETWORK_OFFLINE?U("Check your internet connection and try reloading this video.",t):e.muxCode===H.NETWORK_TOKEN_EXPIRED?U("The video\u2019s secured {tokenNamePrefix}-token has expired.",t).format({tokenNamePrefix:n}):e.muxCode===H.NETWORK_TOKEN_SUB_MISMATCH?U("The video\u2019s playback ID does not match the one encoded in the {tokenNamePrefix}-token.",t).format({tokenNamePrefix:n}):e.muxCode===H.NETWORK_TOKEN_MALFORMED?U("{category} URL is formatted incorrectly",t).format({category:r}):[H.NETWORK_TOKEN_AUD_MISMATCH,H.NETWORK_TOKEN_AUD_MISSING].includes(e.muxCode)?U("The {tokenNamePrefix}-token is formatted with incorrect information.",t).format({tokenNamePrefix:n}):[H.NETWORK_TOKEN_MISSING,H.NETWORK_INVALID_URL].includes(e.muxCode)?U("The video URL or {tokenNamePrefix}-token are formatted with incorrect or incomplete information.",t).format({tokenNamePrefix:n}):e.muxCode===H.NETWORK_NOT_FOUND?"":e.muxCode===H.NETWORK_NOT_READY?U("The live stream or video file are not yet ready.",t):e.message}return e.code&&(e.code===L.MEDIA_ERR_NETWORK||e.code===L.MEDIA_ERR_DECODE||(e.code,L.MEDIA_ERR_SRC_NOT_SUPPORTED)),e.message},R1=(e,t=!1)=>({title:S1(e,t).toString(),message:I1(e,t).toString()}),C1=e=>{if(e.muxCode){if(e.muxCode===H.NETWORK_TOKEN_EXPIRED)return"403-expired-token.md";if(e.muxCode===H.NETWORK_TOKEN_MALFORMED)return"403-malformatted-token.md";if([H.NETWORK_TOKEN_AUD_MISMATCH,H.NETWORK_TOKEN_AUD_MISSING].includes(e.muxCode))return"403-incorrect-aud-value.md";if(e.muxCode===H.NETWORK_TOKEN_SUB_MISMATCH)return"403-playback-id-mismatch.md";if(e.muxCode===H.NETWORK_TOKEN_MISSING)return"missing-signed-tokens.md";if(e.muxCode===H.NETWORK_NOT_FOUND)return"404-not-found.md";if(e.muxCode===H.NETWORK_NOT_READY)return"412-not-playable.md"}if(e.code){if(e.code===L.MEDIA_ERR_NETWORK)return"";if(e.code===L.MEDIA_ERR_DECODE)return"media-decode-error.md";if(e.code===L.MEDIA_ERR_SRC_NOT_SUPPORTED)return"media-src-not-supported.md"}return""},Uv=(e,t)=>{let i=C1(e);return{message:e.message,context:e.context,file:i}},D1=`<template id="media-theme-gerwig">
  <style>
    @keyframes pre-play-hide {
      0% {
        transform: scale(1);
        opacity: 1;
      }

      30% {
        transform: scale(0.7);
      }

      100% {
        transform: scale(1.5);
        opacity: 0;
      }
    }

    :host {
      --_primary-color: var(--media-primary-color, #fff);
      --_secondary-color: var(--media-secondary-color, transparent);
      --_accent-color: var(--media-accent-color, #fa50b5);
      --_text-color: var(--media-text-color, #000);

      --media-icon-color: var(--_primary-color);
      --media-control-background: var(--_secondary-color);
      --media-control-hover-background: var(--_accent-color);
      --media-time-buffered-color: rgba(255, 255, 255, 0.4);
      --media-preview-time-text-shadow: none;
      --media-control-height: 14px;
      --media-control-padding: 6px;
      --media-tooltip-container-margin: 6px;
      --media-tooltip-distance: 18px;

      color: var(--_primary-color);
      display: inline-block;
      width: 100%;
      height: 100%;
    }

    :host([audio]) {
      --_secondary-color: var(--media-secondary-color, black);
      --media-preview-time-text-shadow: none;
    }

    :host([audio]) ::slotted([slot='media']) {
      height: 0px;
    }

    :host([audio]) media-loading-indicator {
      display: none;
    }

    :host([audio]) media-controller {
      background: transparent;
    }

    :host([audio]) media-controller::part(vertical-layer) {
      background: transparent;
    }

    :host([audio]) media-control-bar {
      width: 100%;
      background-color: var(--media-control-background);
    }

    /*
     * 0.433s is the transition duration for VTT Regions.
     * Borrowed here, so the captions don't move too fast.
     */
    media-controller {
      --media-webkit-text-track-transform: translateY(0) scale(0.98);
      --media-webkit-text-track-transition: transform 0.433s ease-out 0.3s;
    }
    media-controller:is([mediapaused], :not([userinactive])) {
      --media-webkit-text-track-transform: translateY(-50px) scale(0.98);
      --media-webkit-text-track-transition: transform 0.15s ease;
    }

    /*
     * CSS specific to iOS devices.
     * See: https://stackoverflow.com/questions/30102792/css-media-query-to-target-only-ios-devices/60220757#60220757
     */
    @supports (-webkit-touch-callout: none) {
      /* Disable subtitle adjusting for iOS Safari */
      media-controller[mediaisfullscreen] {
        --media-webkit-text-track-transform: unset;
        --media-webkit-text-track-transition: unset;
      }
    }

    media-time-range {
      --media-box-padding-left: 6px;
      --media-box-padding-right: 6px;
      --media-range-bar-color: var(--_accent-color);
      --media-time-range-buffered-color: var(--_primary-color);
      --media-range-track-color: transparent;
      --media-range-track-background: rgba(255, 255, 255, 0.4);
      --media-range-thumb-background: radial-gradient(
        circle,
        #000 0%,
        #000 25%,
        var(--_accent-color) 25%,
        var(--_accent-color)
      );
      --media-range-thumb-width: 12px;
      --media-range-thumb-height: 12px;
      --media-range-thumb-transform: scale(0);
      --media-range-thumb-transition: transform 0.3s;
      --media-range-thumb-opacity: 1;
      --media-preview-background: var(--_primary-color);
      --media-box-arrow-background: var(--_primary-color);
      --media-preview-thumbnail-border: 5px solid var(--_primary-color);
      --media-preview-border-radius: 5px;
      --media-text-color: var(--_text-color);
      --media-control-hover-background: transparent;
      --media-preview-chapter-text-shadow: none;
      color: var(--_accent-color);
      padding: 0 6px;
    }

    :host([audio]) media-time-range {
      --media-preview-time-padding: 1.5px 6px;
      --media-preview-box-margin: 0 0 -5px;
    }

    media-time-range:hover {
      --media-range-thumb-transform: scale(1);
    }

    media-preview-thumbnail {
      border-bottom-width: 0;
    }

    [part~='menu'] {
      border-radius: 2px;
      border: 1px solid rgba(0, 0, 0, 0.1);
      bottom: 50px;
      padding: 2.5px 10px;
    }

    [part~='menu']::part(indicator) {
      fill: var(--_accent-color);
    }

    [part~='menu']::part(menu-item) {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      padding: 6px 10px;
      min-height: 34px;
    }

    [part~='menu']::part(checked) {
      font-weight: 700;
    }

    media-captions-menu,
    media-rendition-menu,
    media-audio-track-menu,
    media-playback-rate-menu {
      position: absolute; /* ensure they don't take up space in DOM on load */
      --media-menu-background: var(--_primary-color);
      --media-menu-item-checked-background: transparent;
      --media-text-color: var(--_text-color);
      --media-menu-item-hover-background: transparent;
      --media-menu-item-hover-outline: var(--_accent-color) solid 1px;
    }

    /* The icon is a circle so make it 16px high instead of 14px for more balance. */
    media-audio-track-menu-button {
      --media-control-padding: 5px;
      --media-control-height: 16px;
    }

    media-playback-rate-menu-button {
      --media-control-padding: 6px 3px;
      min-width: 4.4ch;
    }

    media-playback-rate-menu {
      --media-menu-flex-direction: row;
      --media-menu-item-checked-background: var(--_accent-color);
      --media-menu-item-checked-indicator-display: none;
      margin-right: 6px;
      padding: 0;
      --media-menu-gap: 0.25em;
    }

    media-playback-rate-menu[part~='menu']::part(menu-item) {
      padding: 6px 6px 6px 8px;
    }

    media-playback-rate-menu[part~='menu']::part(checked) {
      color: #fff;
    }

    :host(:not([audio])) media-time-range {
      /* Adding px is required here for calc() */
      --media-range-padding: 0px;
      background: transparent;
      z-index: 10;
      height: 10px;
      bottom: -3px;
      width: 100%;
    }

    media-control-bar :is([role='button'], [role='switch'], button) {
      line-height: 0;
    }

    media-control-bar :is([part*='button'], [part*='range'], [part*='display']) {
      border-radius: 3px;
    }

    .spacer {
      flex-grow: 1;
      background-color: var(--media-control-background, rgba(20, 20, 30, 0.7));
    }

    media-control-bar[slot~='top-chrome'] {
      min-height: 42px;
      pointer-events: none;
    }

    media-control-bar {
      --gradient-steps:
        hsl(0 0% 0% / 0) 0%, hsl(0 0% 0% / 0.013) 8.1%, hsl(0 0% 0% / 0.049) 15.5%, hsl(0 0% 0% / 0.104) 22.5%,
        hsl(0 0% 0% / 0.175) 29%, hsl(0 0% 0% / 0.259) 35.3%, hsl(0 0% 0% / 0.352) 41.2%, hsl(0 0% 0% / 0.45) 47.1%,
        hsl(0 0% 0% / 0.55) 52.9%, hsl(0 0% 0% / 0.648) 58.8%, hsl(0 0% 0% / 0.741) 64.7%, hsl(0 0% 0% / 0.825) 71%,
        hsl(0 0% 0% / 0.896) 77.5%, hsl(0 0% 0% / 0.951) 84.5%, hsl(0 0% 0% / 0.987) 91.9%, hsl(0 0% 0%) 100%;
    }

    :host([title]:not([audio])) media-control-bar[slot='top-chrome']::before {
      content: '';
      position: absolute;
      width: 100%;
      padding-bottom: min(100px, 25%);
      background: linear-gradient(to top, var(--gradient-steps));
      opacity: 0.8;
      pointer-events: none;
    }

    :host(:not([audio])) media-control-bar[part~='bottom']::before {
      content: '';
      position: absolute;
      width: 100%;
      bottom: 0;
      left: 0;
      padding-bottom: min(100px, 25%);
      background: linear-gradient(to bottom, var(--gradient-steps));
      opacity: 0.8;
      z-index: 1;
      pointer-events: none;
    }

    media-control-bar[part~='bottom'] > * {
      z-index: 20;
    }

    media-control-bar[part~='bottom'] {
      padding: 6px 6px;
    }

    media-control-bar[slot~='top-chrome'] > * {
      --media-control-background: transparent;
      --media-control-hover-background: transparent;
      position: relative;
    }

    media-controller::part(vertical-layer) {
      transition: background-color 1s;
    }

    media-controller:is([mediapaused], :not([userinactive]))::part(vertical-layer) {
      background-color: var(--controls-backdrop-color, var(--controls, transparent));
      transition: background-color 0.25s;
    }

    .center-controls {
      --media-button-icon-width: 100%;
      --media-button-icon-height: auto;
      --media-tooltip-display: none;
      pointer-events: none;
      width: 100%;
      display: flex;
      flex-flow: row;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 0 2px rgb(0 0 0 / 0.25)) drop-shadow(0 0 6px rgb(0 0 0 / 0.25));
      paint-order: stroke;
      stroke: rgba(102, 102, 102, 1);
      stroke-width: 0.3px;
      text-shadow:
        0 0 2px rgb(0 0 0 / 0.25),
        0 0 6px rgb(0 0 0 / 0.25);
    }

    .center-controls media-play-button {
      --media-control-background: transparent;
      --media-control-hover-background: transparent;
      --media-control-padding: 0;
      width: 40px;
    }

    [breakpointsm] .center-controls media-play-button {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      transition: background 0.4s;
      padding: 24px;
      --media-control-background: #000;
      --media-control-hover-background: var(--_accent-color);
    }

    .center-controls media-seek-backward-button,
    .center-controls media-seek-forward-button {
      --media-control-background: transparent;
      --media-control-hover-background: transparent;
      padding: 0;
      margin: 0 20px;
      width: max(33px, min(8%, 40px));
    }

    [breakpointsm]:not([audio]) .center-controls.pre-playback {
      display: grid;
      align-items: initial;
      justify-content: initial;
      height: 100%;
      overflow: hidden;
    }

    [breakpointsm]:not([audio]) .center-controls.pre-playback media-play-button {
      place-self: var(--_pre-playback-place, center);
      grid-area: 1 / 1;
      margin: 16px;
    }

    /* Show and hide controls or pre-playback state */

    [breakpointsm]:is([mediahasplayed], :not([mediapaused])):not([audio])
      .center-controls.pre-playback
      media-play-button {
      /* Using \`forwards\` would lead to a laggy UI after the animation got in the end state */
      animation: 0.3s linear pre-play-hide;
      opacity: 0;
      pointer-events: none;
    }

    .autoplay-unmute {
      --media-control-hover-background: transparent;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 0 2px rgb(0 0 0 / 0.25)) drop-shadow(0 0 6px rgb(0 0 0 / 0.25));
    }

    .autoplay-unmute-btn {
      --media-control-height: 16px;
      border-radius: 8px;
      background: #000;
      color: var(--_primary-color);
      display: flex;
      align-items: center;
      padding: 8px 16px;
      font-size: 18px;
      font-weight: 500;
      cursor: pointer;
    }

    .autoplay-unmute-btn:hover {
      background: var(--_accent-color);
    }

    [breakpointsm] .autoplay-unmute-btn {
      --media-control-height: 30px;
      padding: 14px 24px;
      font-size: 26px;
    }

    .autoplay-unmute-btn svg {
      margin: 0 6px 0 0;
    }

    [breakpointsm] .autoplay-unmute-btn svg {
      margin: 0 10px 0 0;
    }

    media-controller:not([audio]):not([mediahasplayed]) *:is(media-control-bar, media-time-range) {
      display: none;
    }

    media-error-dialog:not([mediaerrorcode]) {
      opacity: 0;
    }

    media-loading-indicator {
      --media-loading-icon-width: 100%;
      --media-button-icon-height: auto;
      display: var(--media-control-display, var(--media-loading-indicator-display, flex));
      pointer-events: none;
      position: absolute;
      width: min(15%, 150px);
      flex-flow: row;
      align-items: center;
      justify-content: center;
    }

    /* Intentionally don't target the div for transition but the children
     of the div. Prevents messing with media-chrome's autohide feature. */
    media-loading-indicator + div * {
      transition: opacity 0.15s;
      opacity: 1;
    }

    media-loading-indicator[medialoading]:not([mediapaused]) ~ div > * {
      opacity: 0;
      transition-delay: 400ms;
    }

    media-volume-range {
      width: min(100%, 100px);
      --media-range-padding-left: 10px;
      --media-range-padding-right: 10px;
      --media-range-thumb-width: 12px;
      --media-range-thumb-height: 12px;
      --media-range-thumb-background: radial-gradient(
        circle,
        #000 0%,
        #000 25%,
        var(--_primary-color) 25%,
        var(--_primary-color)
      );
      --media-control-hover-background: none;
    }

    media-time-display {
      white-space: nowrap;
    }

    /* Generic style for explicitly disabled controls */
    media-control-bar[part~='bottom'] [disabled],
    media-control-bar[part~='bottom'] [aria-disabled='true'] {
      opacity: 60%;
      cursor: not-allowed;
    }

    media-text-display {
      --media-font-size: 16px;
      --media-control-padding: 14px;
      font-weight: 500;
    }

    media-play-button.animated *:is(g, path) {
      transition: all 0.3s;
    }

    media-play-button.animated[mediapaused] .pause-icon-pt1 {
      opacity: 0;
    }

    media-play-button.animated[mediapaused] .pause-icon-pt2 {
      transform-origin: center center;
      transform: scaleY(0);
    }

    media-play-button.animated[mediapaused] .play-icon {
      clip-path: inset(0 0 0 0);
    }

    media-play-button.animated:not([mediapaused]) .play-icon {
      clip-path: inset(0 0 0 100%);
    }

    media-seek-forward-button,
    media-seek-backward-button {
      --media-font-weight: 400;
    }

    .mute-icon {
      display: inline-block;
    }

    .mute-icon :is(path, g) {
      transition: opacity 0.5s;
    }

    .muted {
      opacity: 0;
    }

    media-mute-button[mediavolumelevel='low'] :is(.volume-medium, .volume-high),
    media-mute-button[mediavolumelevel='medium'] :is(.volume-high) {
      opacity: 0;
    }

    media-mute-button[mediavolumelevel='off'] .unmuted {
      opacity: 0;
    }

    media-mute-button[mediavolumelevel='off'] .muted {
      opacity: 1;
    }

    /**
     * Our defaults for these buttons are to hide them at small sizes
     * users can override this with CSS
     */
    media-controller:not([breakpointsm]):not([audio]) {
      --bottom-play-button: none;
      --bottom-seek-backward-button: none;
      --bottom-seek-forward-button: none;
      --bottom-time-display: none;
      --bottom-playback-rate-menu-button: none;
      --bottom-pip-button: none;
    }

    [part='mux-badge'] {
      position: absolute;
      bottom: 10px;
      right: 10px;
      z-index: 2;
      opacity: 0.6;
      transition:
        opacity 0.2s ease-in-out,
        bottom 0.2s ease-in-out;
    }

    [part='mux-badge']:hover {
      opacity: 1;
    }

    [part='mux-badge'] a {
      font-size: 14px;
      font-family: var(--_font-family);
      color: var(--_primary-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    [part='mux-badge'] .mux-badge-text {
      transition: opacity 0.5s ease-in-out;
      opacity: 0;
    }

    [part='mux-badge'] .mux-badge-logo {
      width: 40px;
      height: auto;
      display: inline-block;
    }

    [part='mux-badge'] .mux-badge-logo svg {
      width: 100%;
      height: 100%;
      fill: white;
    }

    media-controller:not([userinactive]):not([mediahasplayed]) [part='mux-badge'],
    media-controller:not([userinactive]) [part='mux-badge'],
    media-controller[mediahasplayed][mediapaused] [part='mux-badge'] {
      transition: bottom 0.1s ease-in-out;
    }

    media-controller[userinactive]:not([mediapaused]) [part='mux-badge'] {
      transition: bottom 0.2s ease-in-out 0.62s;
    }

    media-controller:not([userinactive]) [part='mux-badge'] .mux-badge-text,
    media-controller[mediahasplayed][mediapaused] [part='mux-badge'] .mux-badge-text {
      opacity: 1;
    }

    media-controller[userinactive]:not([mediapaused]) [part='mux-badge'] .mux-badge-text {
      opacity: 0;
    }

    media-controller[userinactive]:not([mediapaused]) [part='mux-badge'] {
      bottom: 10px;
    }

    media-controller:not([userinactive]):not([mediahasplayed]) [part='mux-badge'] {
      bottom: 10px;
    }

    media-controller:not([userinactive])[mediahasplayed] [part='mux-badge'],
    media-controller[mediahasplayed][mediapaused] [part='mux-badge'] {
      bottom: calc(28px + var(--media-control-height, 0px) + var(--media-control-padding, 0px) * 2);
    }
  </style>

  <template partial="TitleDisplay">
    <template if="videotitle">
      <template if="videotitle != true">
        <media-text-display part="top title display" class="title-display">{{videotitle}}</media-text-display>
      </template>
    </template>
    <template if="!videotitle">
      <template if="title">
        <media-text-display part="top title display" class="title-display">{{title}}</media-text-display>
      </template>
    </template>
  </template>

  <template partial="PlayButton">
    <media-play-button
      part="{{section ?? 'bottom'}} play button"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
      class="animated"
    >
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="icon">
        <g class="play-icon">
          <path
            d="M15.5987 6.2911L3.45577 0.110898C2.83667 -0.204202 2.06287 0.189698 2.06287 0.819798V13.1802C2.06287 13.8103 2.83667 14.2042 3.45577 13.8891L15.5987 7.7089C16.2178 7.3938 16.2178 6.6061 15.5987 6.2911Z"
          />
        </g>
        <g class="pause-icon">
          <path
            class="pause-icon-pt1"
            d="M5.90709 0H2.96889C2.46857 0 2.06299 0.405585 2.06299 0.9059V13.0941C2.06299 13.5944 2.46857 14 2.96889 14H5.90709C6.4074 14 6.81299 13.5944 6.81299 13.0941V0.9059C6.81299 0.405585 6.4074 0 5.90709 0Z"
          />
          <path
            class="pause-icon-pt2"
            d="M15.1571 0H12.2189C11.7186 0 11.313 0.405585 11.313 0.9059V13.0941C11.313 13.5944 11.7186 14 12.2189 14H15.1571C15.6574 14 16.063 13.5944 16.063 13.0941V0.9059C16.063 0.405585 15.6574 0 15.1571 0Z"
          />
        </g>
      </svg>
    </media-play-button>
  </template>

  <template partial="PrePlayButton">
    <media-play-button
      part="{{section ?? 'center'}} play button pre-play"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="icon" style="transform: translate(3px, 0)">
        <path
          d="M15.5987 6.2911L3.45577 0.110898C2.83667 -0.204202 2.06287 0.189698 2.06287 0.819798V13.1802C2.06287 13.8103 2.83667 14.2042 3.45577 13.8891L15.5987 7.7089C16.2178 7.3938 16.2178 6.6061 15.5987 6.2911Z"
        />
      </svg>
    </media-play-button>
  </template>

  <template partial="SeekBackwardButton">
    <media-seek-backward-button
      seekoffset="{{backwardseekoffset}}"
      part="{{section ?? 'bottom'}} seek-backward button"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <svg viewBox="0 0 22 14" aria-hidden="true" slot="icon">
        <path
          d="M3.65 2.07888L0.0864 6.7279C-0.0288 6.87812 -0.0288 7.12188 0.0864 7.2721L3.65 11.9211C3.7792 12.0896 4 11.9703 4 11.7321V2.26787C4 2.02968 3.7792 1.9104 3.65 2.07888Z"
        />
        <text transform="translate(6 12)" style="font-size: 14px; font-family: 'ArialMT', 'Arial'">
          {{backwardseekoffset}}
        </text>
      </svg>
    </media-seek-backward-button>
  </template>

  <template partial="SeekForwardButton">
    <media-seek-forward-button
      seekoffset="{{forwardseekoffset}}"
      part="{{section ?? 'bottom'}} seek-forward button"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <svg viewBox="0 0 22 14" aria-hidden="true" slot="icon">
        <g>
          <text transform="translate(-1 12)" style="font-size: 14px; font-family: 'ArialMT', 'Arial'">
            {{forwardseekoffset}}
          </text>
          <path
            d="M18.35 11.9211L21.9136 7.2721C22.0288 7.12188 22.0288 6.87812 21.9136 6.7279L18.35 2.07888C18.2208 1.91041 18 2.02968 18 2.26787V11.7321C18 11.9703 18.2208 12.0896 18.35 11.9211Z"
          />
        </g>
      </svg>
    </media-seek-forward-button>
  </template>

  <template partial="MuteButton">
    <media-mute-button part="bottom mute button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" slot="icon" class="mute-icon" aria-hidden="true">
        <g class="unmuted">
          <path
            d="M6.76786 1.21233L3.98606 3.98924H1.19937C0.593146 3.98924 0.101743 4.51375 0.101743 5.1607V6.96412L0 6.99998L0.101743 7.03583V8.83926C0.101743 9.48633 0.593146 10.0108 1.19937 10.0108H3.98606L6.76773 12.7877C7.23561 13.2547 8 12.9007 8 12.2171V1.78301C8 1.09925 7.23574 0.745258 6.76786 1.21233Z"
          />
          <path
            class="volume-low"
            d="M10 3.54781C10.7452 4.55141 11.1393 5.74511 11.1393 6.99991C11.1393 8.25471 10.7453 9.44791 10 10.4515L10.7988 11.0496C11.6734 9.87201 12.1356 8.47161 12.1356 6.99991C12.1356 5.52821 11.6735 4.12731 10.7988 2.94971L10 3.54781Z"
          />
          <path
            class="volume-medium"
            d="M12.3778 2.40086C13.2709 3.76756 13.7428 5.35806 13.7428 7.00026C13.7428 8.64246 13.2709 10.233 12.3778 11.5992L13.2106 12.1484C14.2107 10.6185 14.739 8.83796 14.739 7.00016C14.739 5.16236 14.2107 3.38236 13.2106 1.85156L12.3778 2.40086Z"
          />
          <path
            class="volume-high"
            d="M15.5981 0.75L14.7478 1.2719C15.7937 2.9919 16.3468 4.9723 16.3468 7C16.3468 9.0277 15.7937 11.0082 14.7478 12.7281L15.5981 13.25C16.7398 11.3722 17.343 9.211 17.343 7C17.343 4.789 16.7398 2.6268 15.5981 0.75Z"
          />
        </g>
        <g class="muted">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M4.39976 4.98924H1.19937C1.19429 4.98924 1.17777 4.98961 1.15296 5.01609C1.1271 5.04369 1.10174 5.09245 1.10174 5.1607V8.83926C1.10174 8.90761 1.12714 8.95641 1.15299 8.984C1.17779 9.01047 1.1943 9.01084 1.19937 9.01084H4.39977L7 11.6066V2.39357L4.39976 4.98924ZM7.47434 1.92006C7.4743 1.9201 7.47439 1.92002 7.47434 1.92006V1.92006ZM6.76773 12.7877L3.98606 10.0108H1.19937C0.593146 10.0108 0.101743 9.48633 0.101743 8.83926V7.03583L0 6.99998L0.101743 6.96412V5.1607C0.101743 4.51375 0.593146 3.98924 1.19937 3.98924H3.98606L6.76786 1.21233C7.23574 0.745258 8 1.09925 8 1.78301V12.2171C8 12.9007 7.23561 13.2547 6.76773 12.7877Z"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M15.2677 9.30323C15.463 9.49849 15.7796 9.49849 15.9749 9.30323C16.1701 9.10796 16.1701 8.79138 15.9749 8.59612L14.2071 6.82841L15.9749 5.06066C16.1702 4.8654 16.1702 4.54882 15.9749 4.35355C15.7796 4.15829 15.4631 4.15829 15.2678 4.35355L13.5 6.1213L11.7322 4.35348C11.537 4.15822 11.2204 4.15822 11.0251 4.35348C10.8298 4.54874 10.8298 4.86532 11.0251 5.06058L12.7929 6.82841L11.0251 8.59619C10.8299 8.79146 10.8299 9.10804 11.0251 9.3033C11.2204 9.49856 11.537 9.49856 11.7323 9.3033L13.5 7.53552L15.2677 9.30323Z"
          />
        </g>
      </svg>
    </media-mute-button>
  </template>

  <template partial="PipButton">
    <media-pip-button part="bottom pip button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="icon">
        <path
          d="M15.9891 0H2.011C0.9004 0 0 0.9003 0 2.0109V11.989C0 13.0996 0.9004 14 2.011 14H15.9891C17.0997 14 18 13.0997 18 11.9891V2.0109C18 0.9003 17.0997 0 15.9891 0ZM17 11.9891C17 12.5465 16.5465 13 15.9891 13H2.011C1.4536 13 1.0001 12.5465 1.0001 11.9891V2.0109C1.0001 1.4535 1.4536 0.9999 2.011 0.9999H15.9891C16.5465 0.9999 17 1.4535 17 2.0109V11.9891Z"
        />
        <path
          d="M15.356 5.67822H8.19523C8.03253 5.67822 7.90063 5.81012 7.90063 5.97282V11.3836C7.90063 11.5463 8.03253 11.6782 8.19523 11.6782H15.356C15.5187 11.6782 15.6506 11.5463 15.6506 11.3836V5.97282C15.6506 5.81012 15.5187 5.67822 15.356 5.67822Z"
        />
      </svg>
    </media-pip-button>
  </template>

  <template partial="CaptionsMenu">
    <media-captions-menu-button part="bottom captions button">
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="on">
        <path
          d="M15.989 0H2.011C0.9004 0 0 0.9003 0 2.0109V11.9891C0 13.0997 0.9004 14 2.011 14H15.989C17.0997 14 18 13.0997 18 11.9891V2.0109C18 0.9003 17.0997 0 15.989 0ZM4.2292 8.7639C4.5954 9.1902 5.0935 9.4031 5.7233 9.4031C6.1852 9.4031 6.5544 9.301 6.8302 9.0969C7.1061 8.8933 7.2863 8.614 7.3702 8.26H8.4322C8.3062 8.884 8.0093 9.3733 7.5411 9.7273C7.0733 10.0813 6.4703 10.2581 5.732 10.2581C5.108 10.2581 4.5699 10.1219 4.1168 9.8489C3.6637 9.5759 3.3141 9.1946 3.0685 8.7058C2.8224 8.2165 2.6994 7.6511 2.6994 7.009C2.6994 6.3611 2.8224 5.7927 3.0685 5.3034C3.3141 4.8146 3.6637 4.4323 4.1168 4.1559C4.5699 3.88 5.108 3.7418 5.732 3.7418C6.4703 3.7418 7.0733 3.922 7.5411 4.2818C8.0094 4.6422 8.3062 5.1461 8.4322 5.794H7.3702C7.2862 5.4283 7.106 5.1368 6.8302 4.921C6.5544 4.7052 6.1852 4.5968 5.7233 4.5968C5.0934 4.5968 4.5954 4.8116 4.2292 5.2404C3.8635 5.6696 3.6804 6.259 3.6804 7.009C3.6804 7.7531 3.8635 8.3381 4.2292 8.7639ZM11.0974 8.7639C11.4636 9.1902 11.9617 9.4031 12.5915 9.4031C13.0534 9.4031 13.4226 9.301 13.6984 9.0969C13.9743 8.8933 14.1545 8.614 14.2384 8.26H15.3004C15.1744 8.884 14.8775 9.3733 14.4093 9.7273C13.9415 10.0813 13.3385 10.2581 12.6002 10.2581C11.9762 10.2581 11.4381 10.1219 10.985 9.8489C10.5319 9.5759 10.1823 9.1946 9.9367 8.7058C9.6906 8.2165 9.5676 7.6511 9.5676 7.009C9.5676 6.3611 9.6906 5.7927 9.9367 5.3034C10.1823 4.8146 10.5319 4.4323 10.985 4.1559C11.4381 3.88 11.9762 3.7418 12.6002 3.7418C13.3385 3.7418 13.9415 3.922 14.4093 4.2818C14.8776 4.6422 15.1744 5.1461 15.3004 5.794H14.2384C14.1544 5.4283 13.9742 5.1368 13.6984 4.921C13.4226 4.7052 13.0534 4.5968 12.5915 4.5968C11.9616 4.5968 11.4636 4.8116 11.0974 5.2404C10.7317 5.6696 10.5486 6.259 10.5486 7.009C10.5486 7.7531 10.7317 8.3381 11.0974 8.7639Z"
        />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 18 14" slot="off">
        <path
          d="M5.73219 10.258C5.10819 10.258 4.57009 10.1218 4.11699 9.8488C3.66389 9.5758 3.31429 9.1945 3.06869 8.7057C2.82259 8.2164 2.69958 7.651 2.69958 7.0089C2.69958 6.361 2.82259 5.7926 3.06869 5.3033C3.31429 4.8145 3.66389 4.4322 4.11699 4.1558C4.57009 3.8799 5.10819 3.7417 5.73219 3.7417C6.47049 3.7417 7.07348 3.9219 7.54128 4.2817C8.00958 4.6421 8.30638 5.146 8.43238 5.7939H7.37039C7.28639 5.4282 7.10618 5.1367 6.83039 4.9209C6.55459 4.7051 6.18538 4.5967 5.72348 4.5967C5.09358 4.5967 4.59559 4.8115 4.22939 5.2403C3.86369 5.6695 3.68058 6.2589 3.68058 7.0089C3.68058 7.753 3.86369 8.338 4.22939 8.7638C4.59559 9.1901 5.09368 9.403 5.72348 9.403C6.18538 9.403 6.55459 9.3009 6.83039 9.0968C7.10629 8.8932 7.28649 8.6139 7.37039 8.2599H8.43238C8.30638 8.8839 8.00948 9.3732 7.54128 9.7272C7.07348 10.0812 6.47049 10.258 5.73219 10.258Z"
        />
        <path
          d="M12.6003 10.258C11.9763 10.258 11.4382 10.1218 10.9851 9.8488C10.532 9.5758 10.1824 9.1945 9.93685 8.7057C9.69075 8.2164 9.56775 7.651 9.56775 7.0089C9.56775 6.361 9.69075 5.7926 9.93685 5.3033C10.1824 4.8145 10.532 4.4322 10.9851 4.1558C11.4382 3.8799 11.9763 3.7417 12.6003 3.7417C13.3386 3.7417 13.9416 3.9219 14.4094 4.2817C14.8777 4.6421 15.1745 5.146 15.3005 5.7939H14.2385C14.1545 5.4282 13.9743 5.1367 13.6985 4.9209C13.4227 4.7051 13.0535 4.5967 12.5916 4.5967C11.9617 4.5967 11.4637 4.8115 11.0975 5.2403C10.7318 5.6695 10.5487 6.2589 10.5487 7.0089C10.5487 7.753 10.7318 8.338 11.0975 8.7638C11.4637 9.1901 11.9618 9.403 12.5916 9.403C13.0535 9.403 13.4227 9.3009 13.6985 9.0968C13.9744 8.8932 14.1546 8.6139 14.2385 8.2599H15.3005C15.1745 8.8839 14.8776 9.3732 14.4094 9.7272C13.9416 10.0812 13.3386 10.258 12.6003 10.258Z"
        />
        <path
          d="M15.9891 1C16.5465 1 17 1.4535 17 2.011V11.9891C17 12.5465 16.5465 13 15.9891 13H2.0109C1.4535 13 1 12.5465 1 11.9891V2.0109C1 1.4535 1.4535 0.9999 2.0109 0.9999L15.9891 1ZM15.9891 0H2.0109C0.9003 0 0 0.9003 0 2.0109V11.9891C0 13.0997 0.9003 14 2.0109 14H15.9891C17.0997 14 18 13.0997 18 11.9891V2.0109C18 0.9003 17.0997 0 15.9891 0Z"
        />
      </svg>
    </media-captions-menu-button>
    <media-captions-menu
      hidden
      anchor="auto"
      part="bottom captions menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
      exportparts="menu-item"
    >
      <div slot="checked-indicator">
        <style>
          .indicator {
            position: relative;
            top: 1px;
            width: 0.9em;
            height: auto;
            fill: var(--_accent-color);
            margin-right: 5px;
          }

          [aria-checked='false'] .indicator {
            display: none;
          }
        </style>
        <svg viewBox="0 0 14 18" class="indicator">
          <path
            d="M12.252 3.48c-.115.033-.301.161-.425.291-.059.063-1.407 1.815-2.995 3.894s-2.897 3.79-2.908 3.802c-.013.014-.661-.616-1.672-1.624-.908-.905-1.702-1.681-1.765-1.723-.401-.27-.783-.211-1.176.183a1.285 1.285 0 0 0-.261.342.582.582 0 0 0-.082.35c0 .165.01.205.08.35.075.153.213.296 2.182 2.271 1.156 1.159 2.17 2.159 2.253 2.222.189.143.338.196.539.194.203-.003.412-.104.618-.299.205-.193 6.7-8.693 6.804-8.903a.716.716 0 0 0 .085-.345c.01-.179.005-.203-.062-.339-.124-.252-.45-.531-.746-.639a.784.784 0 0 0-.469-.027"
            fill-rule="evenodd"
          />
        </svg></div
    ></media-captions-menu>
  </template>

  <template partial="AirplayButton">
    <media-airplay-button part="bottom airplay button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="icon">
        <path
          d="M16.1383 0H1.8618C0.8335 0 0 0.8335 0 1.8617V10.1382C0 11.1664 0.8335 12 1.8618 12H3.076C3.1204 11.9433 3.1503 11.8785 3.2012 11.826L4.004 11H1.8618C1.3866 11 1 10.6134 1 10.1382V1.8617C1 1.3865 1.3866 0.9999 1.8618 0.9999H16.1383C16.6135 0.9999 17.0001 1.3865 17.0001 1.8617V10.1382C17.0001 10.6134 16.6135 11 16.1383 11H13.9961L14.7989 11.826C14.8499 11.8785 14.8798 11.9432 14.9241 12H16.1383C17.1665 12 18.0001 11.1664 18.0001 10.1382V1.8617C18 0.8335 17.1665 0 16.1383 0Z"
        />
        <path
          d="M9.55061 8.21903C9.39981 8.06383 9.20001 7.98633 9.00011 7.98633C8.80021 7.98633 8.60031 8.06383 8.44951 8.21903L4.09771 12.697C3.62471 13.1838 3.96961 13.9998 4.64831 13.9998H13.3518C14.0304 13.9998 14.3754 13.1838 13.9023 12.697L9.55061 8.21903Z"
        />
      </svg>
    </media-airplay-button>
  </template>

  <template partial="FullscreenButton">
    <media-fullscreen-button part="bottom fullscreen button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="enter">
        <path
          d="M1.00745 4.39539L1.01445 1.98789C1.01605 1.43049 1.47085 0.978289 2.02835 0.979989L6.39375 0.992589L6.39665 -0.007411L2.03125 -0.020011C0.920646 -0.023211 0.0176463 0.874489 0.0144463 1.98509L0.00744629 4.39539H1.00745Z"
        />
        <path
          d="M17.0144 2.03431L17.0076 4.39541H18.0076L18.0144 2.03721C18.0176 0.926712 17.1199 0.0237125 16.0093 0.0205125L11.6439 0.0078125L11.641 1.00781L16.0064 1.02041C16.5638 1.02201 17.016 1.47681 17.0144 2.03431Z"
        />
        <path
          d="M16.9925 9.60498L16.9855 12.0124C16.9839 12.5698 16.5291 13.022 15.9717 13.0204L11.6063 13.0078L11.6034 14.0078L15.9688 14.0204C17.0794 14.0236 17.9823 13.1259 17.9855 12.0153L17.9925 9.60498H16.9925Z"
        />
        <path
          d="M0.985626 11.9661L0.992426 9.60498H-0.0074737L-0.0142737 11.9632C-0.0174737 13.0738 0.880226 13.9767 1.99083 13.98L6.35623 13.9926L6.35913 12.9926L1.99373 12.98C1.43633 12.9784 0.983926 12.5236 0.985626 11.9661Z"
        />
      </svg>
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="exit">
        <path
          d="M5.39655 -0.0200195L5.38955 2.38748C5.38795 2.94488 4.93315 3.39708 4.37565 3.39538L0.0103463 3.38278L0.00744629 4.38278L4.37285 4.39538C5.48345 4.39858 6.38635 3.50088 6.38965 2.39028L6.39665 -0.0200195H5.39655Z"
        />
        <path
          d="M12.6411 2.36891L12.6479 0.0078125H11.6479L11.6411 2.36601C11.6379 3.47651 12.5356 4.37951 13.6462 4.38271L18.0116 4.39531L18.0145 3.39531L13.6491 3.38271C13.0917 3.38111 12.6395 2.92641 12.6411 2.36891Z"
        />
        <path
          d="M12.6034 14.0204L12.6104 11.613C12.612 11.0556 13.0668 10.6034 13.6242 10.605L17.9896 10.6176L17.9925 9.61759L13.6271 9.60499C12.5165 9.60179 11.6136 10.4995 11.6104 11.6101L11.6034 14.0204H12.6034Z"
        />
        <path
          d="M5.359 11.6315L5.3522 13.9926H6.3522L6.359 11.6344C6.3622 10.5238 5.4645 9.62088 4.3539 9.61758L-0.0115043 9.60498L-0.0144043 10.605L4.351 10.6176C4.9084 10.6192 5.3607 11.074 5.359 11.6315Z"
        />
      </svg>
    </media-fullscreen-button>
  </template>

  <template partial="CastButton">
    <media-cast-button part="bottom cast button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="enter">
        <path
          d="M16.0072 0H2.0291C0.9185 0 0.0181 0.9003 0.0181 2.011V5.5009C0.357 5.5016 0.6895 5.5275 1.0181 5.5669V2.011C1.0181 1.4536 1.4716 1 2.029 1H16.0072C16.5646 1 17.0181 1.4536 17.0181 2.011V11.9891C17.0181 12.5465 16.5646 13 16.0072 13H8.4358C8.4746 13.3286 8.4999 13.6611 8.4999 13.9999H16.0071C17.1177 13.9999 18.018 13.0996 18.018 11.989V2.011C18.0181 0.9003 17.1178 0 16.0072 0ZM0 6.4999V7.4999C3.584 7.4999 6.5 10.4159 6.5 13.9999H7.5C7.5 9.8642 4.1357 6.4999 0 6.4999ZM0 8.7499V9.7499C2.3433 9.7499 4.25 11.6566 4.25 13.9999H5.25C5.25 11.1049 2.895 8.7499 0 8.7499ZM0.0181 11V14H3.0181C3.0181 12.3431 1.675 11 0.0181 11Z"
        />
      </svg>
      <svg viewBox="0 0 18 14" aria-hidden="true" slot="exit">
        <path
          d="M15.9891 0H2.01103C0.900434 0 3.35947e-05 0.9003 3.35947e-05 2.011V5.5009C0.338934 5.5016 0.671434 5.5275 1.00003 5.5669V2.011C1.00003 1.4536 1.45353 1 2.01093 1H15.9891C16.5465 1 17 1.4536 17 2.011V11.9891C17 12.5465 16.5465 13 15.9891 13H8.41773C8.45653 13.3286 8.48183 13.6611 8.48183 13.9999H15.989C17.0996 13.9999 17.9999 13.0996 17.9999 11.989V2.011C18 0.9003 17.0997 0 15.9891 0ZM-0.0180664 6.4999V7.4999C3.56593 7.4999 6.48193 10.4159 6.48193 13.9999H7.48193C7.48193 9.8642 4.11763 6.4999 -0.0180664 6.4999ZM-0.0180664 8.7499V9.7499C2.32523 9.7499 4.23193 11.6566 4.23193 13.9999H5.23193C5.23193 11.1049 2.87693 8.7499 -0.0180664 8.7499ZM3.35947e-05 11V14H3.00003C3.00003 12.3431 1.65693 11 3.35947e-05 11Z"
        />
        <path d="M2.15002 5.634C5.18352 6.4207 7.57252 8.8151 8.35282 11.8499H15.8501V2.1499H2.15002V5.634Z" />
      </svg>
    </media-cast-button>
  </template>

  <template partial="LiveButton">
    <media-live-button part="{{section ?? 'top'}} live button" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <span slot="text">Live</span>
    </media-live-button>
  </template>

  <template partial="PlaybackRateMenu">
    <media-playback-rate-menu-button part="bottom playback-rate button"></media-playback-rate-menu-button>
    <media-playback-rate-menu
      hidden
      anchor="auto"
      rates="{{playbackrates}}"
      exportparts="menu-item"
      part="bottom playback-rate menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    ></media-playback-rate-menu>
  </template>

  <template partial="VolumeRange">
    <media-volume-range
      part="bottom volume range"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    ></media-volume-range>
  </template>

  <template partial="TimeDisplay">
    <media-time-display
      remaining="{{defaultshowremainingtime}}"
      showduration="{{!hideduration}}"
      part="bottom time display"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    ></media-time-display>
  </template>

  <template partial="TimeRange">
    <media-time-range part="bottom time range" disabled="{{disabled}}" aria-disabled="{{disabled}}">
      <media-preview-thumbnail slot="preview"></media-preview-thumbnail>
      <media-preview-chapter-display slot="preview"></media-preview-chapter-display>
      <media-preview-time-display slot="preview"></media-preview-time-display>
      <div slot="preview" part="arrow"></div>
    </media-time-range>
  </template>

  <template partial="AudioTrackMenu">
    <media-audio-track-menu-button part="bottom audio-track button">
      <svg aria-hidden="true" slot="icon" viewBox="0 0 18 16">
        <path d="M9 15A7 7 0 1 1 9 1a7 7 0 0 1 0 14Zm0 1A8 8 0 1 0 9 0a8 8 0 0 0 0 16Z" />
        <path
          d="M5.2 6.3a.5.5 0 0 1 .5.5v2.4a.5.5 0 1 1-1 0V6.8a.5.5 0 0 1 .5-.5Zm2.4-2.4a.5.5 0 0 1 .5.5v7.2a.5.5 0 0 1-1 0V4.4a.5.5 0 0 1 .5-.5ZM10 5.5a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.4-.8a.5.5 0 0 1 .5.5v5.6a.5.5 0 0 1-1 0V5.2a.5.5 0 0 1 .5-.5Z"
        />
      </svg>
    </media-audio-track-menu-button>
    <media-audio-track-menu
      hidden
      anchor="auto"
      part="bottom audio-track menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
      exportparts="menu-item"
    >
      <div slot="checked-indicator">
        <style>
          .indicator {
            position: relative;
            top: 1px;
            width: 0.9em;
            height: auto;
            fill: var(--_accent-color);
            margin-right: 5px;
          }

          [aria-checked='false'] .indicator {
            display: none;
          }
        </style>
        <svg viewBox="0 0 14 18" class="indicator">
          <path
            d="M12.252 3.48c-.115.033-.301.161-.425.291-.059.063-1.407 1.815-2.995 3.894s-2.897 3.79-2.908 3.802c-.013.014-.661-.616-1.672-1.624-.908-.905-1.702-1.681-1.765-1.723-.401-.27-.783-.211-1.176.183a1.285 1.285 0 0 0-.261.342.582.582 0 0 0-.082.35c0 .165.01.205.08.35.075.153.213.296 2.182 2.271 1.156 1.159 2.17 2.159 2.253 2.222.189.143.338.196.539.194.203-.003.412-.104.618-.299.205-.193 6.7-8.693 6.804-8.903a.716.716 0 0 0 .085-.345c.01-.179.005-.203-.062-.339-.124-.252-.45-.531-.746-.639a.784.784 0 0 0-.469-.027"
            fill-rule="evenodd"
          />
        </svg>
      </div>
    </media-audio-track-menu>
  </template>

  <template partial="RenditionMenu">
    <media-rendition-menu-button part="bottom rendition button">
      <svg aria-hidden="true" slot="icon" viewBox="0 0 18 14">
        <path
          d="M2.25 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM9 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6.75 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        />
      </svg>
    </media-rendition-menu-button>
    <media-rendition-menu
      hidden
      anchor="auto"
      part="bottom rendition menu"
      disabled="{{disabled}}"
      aria-disabled="{{disabled}}"
    >
      <div slot="checked-indicator">
        <style>
          .indicator {
            position: relative;
            top: 1px;
            width: 0.9em;
            height: auto;
            fill: var(--_accent-color);
            margin-right: 5px;
          }

          [aria-checked='false'] .indicator {
            display: none;
          }
        </style>
        <svg viewBox="0 0 14 18" class="indicator">
          <path
            d="M12.252 3.48c-.115.033-.301.161-.425.291-.059.063-1.407 1.815-2.995 3.894s-2.897 3.79-2.908 3.802c-.013.014-.661-.616-1.672-1.624-.908-.905-1.702-1.681-1.765-1.723-.401-.27-.783-.211-1.176.183a1.285 1.285 0 0 0-.261.342.582.582 0 0 0-.082.35c0 .165.01.205.08.35.075.153.213.296 2.182 2.271 1.156 1.159 2.17 2.159 2.253 2.222.189.143.338.196.539.194.203-.003.412-.104.618-.299.205-.193 6.7-8.693 6.804-8.903a.716.716 0 0 0 .085-.345c.01-.179.005-.203-.062-.339-.124-.252-.45-.531-.746-.639a.784.784 0 0 0-.469-.027"
            fill-rule="evenodd"
          />
        </svg>
      </div>
    </media-rendition-menu>
  </template>

  <template partial="MuxBadge">
    <div part="mux-badge">
      <a href="https://www.mux.com/player" target="_blank">
        <span class="mux-badge-text">Powered by</span>
        <div class="mux-badge-logo">
          <svg
            viewBox="0 0 1600 500"
            style="fill-rule: evenodd; clip-rule: evenodd; stroke-linejoin: round; stroke-miterlimit: 2"
          >
            <g>
              <path
                d="M994.287,93.486c-17.121,-0 -31,-13.879 -31,-31c0,-17.121 13.879,-31 31,-31c17.121,-0 31,13.879 31,31c0,17.121 -13.879,31 -31,31m0,-93.486c-34.509,-0 -62.484,27.976 -62.484,62.486l0,187.511c0,68.943 -56.09,125.033 -125.032,125.033c-68.942,-0 -125.03,-56.09 -125.03,-125.033l0,-187.511c0,-34.51 -27.976,-62.486 -62.485,-62.486c-34.509,-0 -62.484,27.976 -62.484,62.486l0,187.511c0,137.853 112.149,250.003 249.999,250.003c137.851,-0 250.001,-112.15 250.001,-250.003l0,-187.511c0,-34.51 -27.976,-62.486 -62.485,-62.486"
                style="fill-rule: nonzero"
              ></path>
              <path
                d="M1537.51,468.511c-17.121,-0 -31,-13.879 -31,-31c0,-17.121 13.879,-31 31,-31c17.121,-0 31,13.879 31,31c0,17.121 -13.879,31 -31,31m-275.883,-218.509l-143.33,143.329c-24.402,24.402 -24.402,63.966 0,88.368c24.402,24.402 63.967,24.402 88.369,-0l143.33,-143.329l143.328,143.329c24.402,24.4 63.967,24.402 88.369,-0c24.403,-24.402 24.403,-63.966 0.001,-88.368l-143.33,-143.329l0.001,-0.004l143.329,-143.329c24.402,-24.402 24.402,-63.965 0,-88.367c-24.402,-24.402 -63.967,-24.402 -88.369,-0l-143.329,143.328l-143.329,-143.328c-24.402,-24.401 -63.967,-24.402 -88.369,-0c-24.402,24.402 -24.402,63.965 0,88.367l143.329,143.329l0,0.004Z"
                style="fill-rule: nonzero"
              ></path>
              <path
                d="M437.511,468.521c-17.121,-0 -31,-13.879 -31,-31c0,-17.121 13.879,-31 31,-31c17.121,-0 31,13.879 31,31c0,17.121 -13.879,31 -31,31m23.915,-463.762c-23.348,-9.672 -50.226,-4.327 -68.096,13.544l-143.331,143.329l-143.33,-143.329c-17.871,-17.871 -44.747,-23.216 -68.096,-13.544c-23.349,9.671 -38.574,32.455 -38.574,57.729l0,375.026c0,34.51 27.977,62.486 62.487,62.486c34.51,-0 62.486,-27.976 62.486,-62.486l0,-224.173l80.843,80.844c24.404,24.402 63.965,24.402 88.369,-0l80.843,-80.844l0,224.173c0,34.51 27.976,62.486 62.486,62.486c34.51,-0 62.486,-27.976 62.486,-62.486l0,-375.026c0,-25.274 -15.224,-48.058 -38.573,-57.729"
                style="fill-rule: nonzero"
              ></path>
            </g>
          </svg>
        </div>
      </a>
    </div>
  </template>

  <media-controller
    part="controller"
    defaultstreamtype="{{defaultstreamtype ?? 'on-demand'}}"
    breakpoints="sm:470"
    gesturesdisabled="{{disabled}}"
    hotkeys="{{hotkeys}}"
    nohotkeys="{{nohotkeys}}"
    novolumepref="{{novolumepref}}"
    audio="{{audio}}"
    noautoseektolive="{{noautoseektolive}}"
    defaultsubtitles="{{defaultsubtitles}}"
    defaultduration="{{defaultduration ?? false}}"
    keyboardforwardseekoffset="{{forwardseekoffset}}"
    keyboardbackwardseekoffset="{{backwardseekoffset}}"
    exportparts="layer, media-layer, poster-layer, vertical-layer, centered-layer, gesture-layer"
    style="--_pre-playback-place:{{preplaybackplace ?? 'center'}}"
  >
    <slot name="media" slot="media"></slot>
    <slot name="poster" slot="poster"></slot>

    <media-loading-indicator slot="centered-chrome" noautohide></media-loading-indicator>
    <media-error-dialog slot="dialog" noautohide></media-error-dialog>

    <template if="!audio">
      <!-- Pre-playback UI -->
      <!-- same for both on-demand and live -->
      <div slot="centered-chrome" class="center-controls pre-playback">
        <template if="!breakpointsm">{{>PlayButton section="center"}}</template>
        <template if="breakpointsm">{{>PrePlayButton section="center"}}</template>
      </div>

      <!-- Mux Badge -->
      <template if="proudlydisplaymuxbadge"> {{>MuxBadge}} </template>

      <!-- Autoplay centered unmute button -->
      <!--
        todo: figure out how show this with available state variables
        needs to show when:
        - autoplay is enabled
        - playback has been successful
        - audio is muted
        - in place / instead of the pre-plaback play button
        - not to show again after user has interacted with this button
          - OR user has interacted with the mute button in the control bar
      -->
      <!--
        There should be a >MuteButton to the left of the "Unmute" text, but a templating bug
        makes it appear even if commented out in the markup, add it back when code is un-commented
      -->
      <!-- <div slot="centered-chrome" class="autoplay-unmute">
        <div role="button" class="autoplay-unmute-btn">Unmute</div>
      </div> -->

      <template if="streamtype == 'on-demand'">
        <template if="breakpointsm">
          <media-control-bar part="control-bar top" slot="top-chrome">{{>TitleDisplay}} </media-control-bar>
        </template>
        {{>TimeRange}}
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}} {{>SeekBackwardButton}} {{>SeekForwardButton}} {{>TimeDisplay}} {{>MuteButton}}
          {{>VolumeRange}}
          <div class="spacer"></div>
          {{>RenditionMenu}} {{>PlaybackRateMenu}} {{>AudioTrackMenu}} {{>CaptionsMenu}} {{>AirplayButton}}
          {{>CastButton}} {{>PipButton}} {{>FullscreenButton}}
        </media-control-bar>
      </template>

      <template if="streamtype == 'live'">
        <media-control-bar part="control-bar top" slot="top-chrome">
          {{>LiveButton}}
          <template if="breakpointsm"> {{>TitleDisplay}} </template>
        </media-control-bar>
        <template if="targetlivewindow > 0">{{>TimeRange}}</template>
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}}
          <template if="targetlivewindow > 0">{{>SeekBackwardButton}} {{>SeekForwardButton}}</template>
          {{>MuteButton}} {{>VolumeRange}}
          <div class="spacer"></div>
          {{>RenditionMenu}} {{>AudioTrackMenu}} {{>CaptionsMenu}} {{>AirplayButton}} {{>CastButton}} {{>PipButton}}
          {{>FullscreenButton}}
        </media-control-bar>
      </template>
    </template>

    <template if="audio">
      <template if="streamtype == 'on-demand'">
        <template if="title">
          <media-control-bar part="control-bar top">{{>TitleDisplay}}</media-control-bar>
        </template>
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}}
          <template if="breakpointsm"> {{>SeekBackwardButton}} {{>SeekForwardButton}} </template>
          {{>MuteButton}}
          <template if="breakpointsm">{{>VolumeRange}}</template>
          {{>TimeDisplay}} {{>TimeRange}}
          <template if="breakpointsm">{{>PlaybackRateMenu}}</template>
          {{>AirplayButton}} {{>CastButton}}
        </media-control-bar>
      </template>

      <template if="streamtype == 'live'">
        <template if="title">
          <media-control-bar part="control-bar top">{{>TitleDisplay}}</media-control-bar>
        </template>
        <media-control-bar part="control-bar bottom">
          {{>PlayButton}} {{>LiveButton section="bottom"}} {{>MuteButton}}
          <template if="breakpointsm">
            {{>VolumeRange}}
            <template if="targetlivewindow > 0"> {{>SeekBackwardButton}} {{>SeekForwardButton}} </template>
          </template>
          <template if="targetlivewindow > 0"> {{>TimeDisplay}} {{>TimeRange}} </template>
          <template if="!targetlivewindow"><div class="spacer"></div></template>
          {{>AirplayButton}} {{>CastButton}}
        </media-control-bar>
      </template>
    </template>

    <slot></slot>
  </media-controller>
</template>
`,Hu=xu.createElement("template");"innerHTML"in Hu&&(Hu.innerHTML=D1);var Bv,Wv,Hv=class extends co{};Hv.template=(Wv=(Bv=Hu.content)==null?void 0:Bv.children)==null?void 0:Wv[0],Xe.customElements.get("media-theme-gerwig")||Xe.customElements.define("media-theme-gerwig",Hv);var si={SRC:"src",POSTER:"poster"},S={STYLE:"style",DEFAULT_HIDDEN_CAPTIONS:"default-hidden-captions",PRIMARY_COLOR:"primary-color",SECONDARY_COLOR:"secondary-color",ACCENT_COLOR:"accent-color",FORWARD_SEEK_OFFSET:"forward-seek-offset",BACKWARD_SEEK_OFFSET:"backward-seek-offset",PLAYBACK_TOKEN:"playback-token",THUMBNAIL_TOKEN:"thumbnail-token",STORYBOARD_TOKEN:"storyboard-token",DRM_TOKEN:"drm-token",STORYBOARD_SRC:"storyboard-src",THUMBNAIL_TIME:"thumbnail-time",AUDIO:"audio",NOHOTKEYS:"nohotkeys",HOTKEYS:"hotkeys",PLAYBACK_RATES:"playbackrates",DEFAULT_SHOW_REMAINING_TIME:"default-show-remaining-time",DEFAULT_DURATION:"default-duration",TITLE:"title",VIDEO_TITLE:"video-title",PLACEHOLDER:"placeholder",THEME:"theme",DEFAULT_STREAM_TYPE:"default-stream-type",TARGET_LIVE_WINDOW:"target-live-window",EXTRA_SOURCE_PARAMS:"extra-source-params",NO_VOLUME_PREF:"no-volume-pref",CAST_RECEIVER:"cast-receiver",NO_TOOLTIPS:"no-tooltips",PROUDLY_DISPLAY_MUX_BADGE:"proudly-display-mux-badge"},Vu=["audio","backwardseekoffset","defaultduration","defaultshowremainingtime","defaultsubtitles","noautoseektolive","disabled","exportparts","forwardseekoffset","hideduration","hotkeys","nohotkeys","playbackrates","defaultstreamtype","streamtype","style","targetlivewindow","template","title","videotitle","novolumepref","proudlydisplaymuxbadge"],L1=Lr.formatErrorMessage;function Vv(e){let t=e.videoTitle?{video_title:e.videoTitle}:{};return e.getAttributeNames().filter(i=>i.startsWith("metadata-")).reduce((i,a)=>{let r=e.getAttribute(a);return r!==null&&(i[a.replace(/^metadata-/,"").replace(/-/g,"_")]=r),i},t)}Lr.formatErrorMessage=e=>{var t,i;if(e instanceof L){let a=R1(e,!1);return`
      ${a!=null&&a.title?`<h3>${a.title}</h3>`:""}
      ${a!=null&&a.message||a!=null&&a.linkUrl?`<p>
        ${a==null?void 0:a.message}
        ${a!=null&&a.linkUrl?`<a
              href="${a.linkUrl}"
              target="_blank"
              rel="external noopener"
              aria-label="${(t=a.linkText)!=null?t:""} ${U("(opens in a new window)")}"
              >${(i=a.linkText)!=null?i:a.linkUrl}</a
            >`:""}
      </p>`:""}
    `}return L1(e)};var Ko,$o,Yo,ha,Go,ur,Ee,Ai,Fv,Fu,ma,qv,Kv,$v,Yv,M1=Object.values(y),O1=Object.values(si),N1=Object.values(S),Gv="mux-player",jv={isDialogOpen:!1},x1={redundant_streams:!0},Qv=class extends Mv{constructor(){super(),bt(this,Ee),bt(this,Ko),bt(this,$o,!1),bt(this,Yo,{}),bt(this,ha,!0),bt(this,Go,new p1(this,"hotkeys")),bt(this,ur,{...jv,onCloseErrorDialog:e=>{var t;((t=e.composedPath()[0])==null?void 0:t.localName)==="media-error-dialog"&&we(this,Ee,Fu).call(this,{isDialogOpen:!1})},onFocusInErrorDialog:e=>{var t;((t=e.composedPath()[0])==null?void 0:t.localName)==="media-error-dialog"&&(Iv(this,xu.activeElement)||e.preventDefault())}}),Vt(this,Ko,fl()),this.attachShadow({mode:"open"}),we(this,Ee,Fv).call(this),this.isConnected&&we(this,Ee,Ai).call(this)}static get NAME(){return Gv}static get VERSION(){return Uu}static get observedAttributes(){var e;return[...(e=Mv.observedAttributes)!=null?e:[],...O1,...M1,...N1]}get mediaTheme(){var e;return(e=this.shadowRoot)==null?void 0:e.querySelector("media-theme")}get mediaController(){var e,t;return(t=(e=this.mediaTheme)==null?void 0:e.shadowRoot)==null?void 0:t.querySelector("media-controller")}connectedCallback(){var e;let t=(e=this.shadowRoot)==null?void 0:e.querySelector("mux-video");t&&(t.metadata=Vv(this))}attributeChangedCallback(e,t,i){var a;switch(we(this,Ee,Ai).call(this),super.attributeChangedCallback(e,t,i),e){case S.HOTKEYS:te(this,Go).value=i;break;case S.THUMBNAIL_TIME:i!=null&&this.tokens.thumbnail&&ni(U("Use of thumbnail-time with thumbnail-token is currently unsupported. Ignore thumbnail-time.").toString());break;case S.THUMBNAIL_TOKEN:if(i){let r=Ea(i);if(r){let{aud:n}=r,s=yr.THUMBNAIL;n!==s&&ni(U("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.").format({aud:n,expectedAud:s,tokenNamePrefix:"thumbnail"}))}}break;case S.STORYBOARD_TOKEN:if(i){let r=Ea(i);if(r){let{aud:n}=r,s=yr.STORYBOARD;n!==s&&ni(U("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.").format({aud:n,expectedAud:s,tokenNamePrefix:"storyboard"}))}}break;case S.DRM_TOKEN:if(i){let r=Ea(i);if(r){let{aud:n}=r,s=yr.DRM;n!==s&&ni(U("The {tokenNamePrefix}-token has an incorrect aud value: {aud}. aud value should be {expectedAud}.").format({aud:n,expectedAud:s,tokenNamePrefix:"drm"}))}}break;case y.PLAYBACK_ID:i!=null&&i.includes("?token")&&ot(U("The specificed playback ID {playbackId} contains a token which must be provided via the playback-token attribute.").format({playbackId:i}));break;case y.STREAM_TYPE:i&&![ie.LIVE,ie.ON_DEMAND,ie.UNKNOWN].includes(i)?["ll-live","live:dvr","ll-live:dvr"].includes(this.streamType)?this.targetLiveWindow=i.includes("dvr")?Number.POSITIVE_INFINITY:0:Dv({file:"invalid-stream-type.md",message:U("Invalid stream-type value supplied: `{streamType}`. Please provide stream-type as either: `on-demand` or `live`").format({streamType:this.streamType})}):i===ie.LIVE?this.getAttribute(S.TARGET_LIVE_WINDOW)==null&&(this.targetLiveWindow=0):this.targetLiveWindow=Number.NaN}[y.PLAYBACK_ID,si.SRC,S.PLAYBACK_TOKEN].includes(e)&&t!==i&&Vt(this,ur,{...te(this,ur),...jv}),we(this,Ee,ma).call(this,{[(a=m1[e])!=null?a:wv(e)]:i})}async requestFullscreen(e){var t;if(!(!this.mediaController||this.mediaController.hasAttribute(h.MEDIA_IS_FULLSCREEN)))return(t=this.mediaController)==null||t.dispatchEvent(new Xe.CustomEvent(N.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0})),new Promise((i,a)=>{var r;(r=this.mediaController)==null||r.addEventListener(Zt.MEDIA_IS_FULLSCREEN,()=>i(),{once:!0})})}async exitFullscreen(){var e;if(!(!this.mediaController||!this.mediaController.hasAttribute(h.MEDIA_IS_FULLSCREEN)))return(e=this.mediaController)==null||e.dispatchEvent(new Xe.CustomEvent(N.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0})),new Promise((t,i)=>{var a;(a=this.mediaController)==null||a.addEventListener(Zt.MEDIA_IS_FULLSCREEN,()=>t(),{once:!0})})}get preferCmcd(){var e;return(e=this.getAttribute(y.PREFER_CMCD))!=null?e:void 0}set preferCmcd(e){e!==this.preferCmcd&&(e?Un.includes(e)?this.setAttribute(y.PREFER_CMCD,e):ni(`Invalid value for preferCmcd. Must be one of ${Un.join()}`):this.removeAttribute(y.PREFER_CMCD))}get hasPlayed(){var e,t;return(t=(e=this.mediaController)==null?void 0:e.hasAttribute(h.MEDIA_HAS_PLAYED))!=null&&t}get inLiveWindow(){var e;return(e=this.mediaController)==null?void 0:e.hasAttribute(h.MEDIA_TIME_IS_LIVE)}get _hls(){var e;return(e=this.media)==null?void 0:e._hls}get mux(){var e;return(e=this.media)==null?void 0:e.mux}get theme(){var e;return(e=this.getAttribute(S.THEME))!=null?e:"gerwig"}set theme(e){this.setAttribute(S.THEME,`${e}`)}get themeProps(){let e=this.mediaTheme;if(!e)return;let t={};for(let i of e.getAttributeNames()){if(Vu.includes(i))continue;let a=e.getAttribute(i);t[wv(i)]=a===""||a}return t}set themeProps(e){var t,i;we(this,Ee,Ai).call(this);let a={...this.themeProps,...e};for(let r in a){if(Vu.includes(r))continue;let n=e==null?void 0:e[r];typeof n=="boolean"||n==null?(t=this.mediaTheme)==null||t.toggleAttribute(Pu(r),!!n):(i=this.mediaTheme)==null||i.setAttribute(Pu(r),n)}}get playbackId(){var e;return(e=this.getAttribute(y.PLAYBACK_ID))!=null?e:void 0}set playbackId(e){e?this.setAttribute(y.PLAYBACK_ID,e):this.removeAttribute(y.PLAYBACK_ID)}get src(){var e,t;return this.playbackId?(e=pa(this,si.SRC))!=null?e:void 0:(t=this.getAttribute(si.SRC))!=null?t:void 0}set src(e){e?this.setAttribute(si.SRC,e):this.removeAttribute(si.SRC)}get poster(){var e;let t=this.getAttribute(si.POSTER);if(t!=null)return t;let{tokens:i}=this;return i.playback&&!i.thumbnail?void ni("Missing expected thumbnail token. No poster image will be shown"):this.playbackId&&!this.audio?c1(this.playbackId,{customDomain:this.customDomain,thumbnailTime:(e=this.thumbnailTime)!=null?e:this.startTime,programTime:this.programStartTime,token:i.thumbnail}):void 0}set poster(e){e||e===""?this.setAttribute(si.POSTER,e):this.removeAttribute(si.POSTER)}get storyboardSrc(){var e;return(e=this.getAttribute(S.STORYBOARD_SRC))!=null?e:void 0}set storyboardSrc(e){e?this.setAttribute(S.STORYBOARD_SRC,e):this.removeAttribute(S.STORYBOARD_SRC)}get storyboard(){let{tokens:e}=this;return this.storyboardSrc&&!e.storyboard?this.storyboardSrc:this.audio||!this.playbackId||!this.streamType||[ie.LIVE,ie.UNKNOWN].includes(this.streamType)||e.playback&&!e.storyboard?void 0:h1(this.playbackId,{customDomain:this.customDomain,token:e.storyboard,programStartTime:this.programStartTime,programEndTime:this.programEndTime})}get audio(){return this.hasAttribute(S.AUDIO)}set audio(e){if(!e)return void this.removeAttribute(S.AUDIO);this.setAttribute(S.AUDIO,"")}get hotkeys(){return te(this,Go)}get nohotkeys(){return this.hasAttribute(S.NOHOTKEYS)}set nohotkeys(e){if(!e)return void this.removeAttribute(S.NOHOTKEYS);this.setAttribute(S.NOHOTKEYS,"")}get thumbnailTime(){return Je(this.getAttribute(S.THUMBNAIL_TIME))}set thumbnailTime(e){this.setAttribute(S.THUMBNAIL_TIME,`${e}`)}get videoTitle(){var e,t;return(t=(e=this.getAttribute(S.VIDEO_TITLE))!=null?e:this.getAttribute(S.TITLE))!=null?t:""}set videoTitle(e){e!==this.videoTitle&&(e?this.setAttribute(S.VIDEO_TITLE,e):this.removeAttribute(S.VIDEO_TITLE))}get placeholder(){var e;return(e=pa(this,S.PLACEHOLDER))!=null?e:""}set placeholder(e){this.setAttribute(S.PLACEHOLDER,`${e}`)}get primaryColor(){var e,t;let i=this.getAttribute(S.PRIMARY_COLOR);if(i!=null||this.mediaTheme&&(i=(t=(e=Xe.getComputedStyle(this.mediaTheme))==null?void 0:e.getPropertyValue("--_primary-color"))==null?void 0:t.trim()))return i}set primaryColor(e){this.setAttribute(S.PRIMARY_COLOR,`${e}`)}get secondaryColor(){var e,t;let i=this.getAttribute(S.SECONDARY_COLOR);if(i!=null||this.mediaTheme&&(i=(t=(e=Xe.getComputedStyle(this.mediaTheme))==null?void 0:e.getPropertyValue("--_secondary-color"))==null?void 0:t.trim()))return i}set secondaryColor(e){this.setAttribute(S.SECONDARY_COLOR,`${e}`)}get accentColor(){var e,t;let i=this.getAttribute(S.ACCENT_COLOR);if(i!=null||this.mediaTheme&&(i=(t=(e=Xe.getComputedStyle(this.mediaTheme))==null?void 0:e.getPropertyValue("--_accent-color"))==null?void 0:t.trim()))return i}set accentColor(e){this.setAttribute(S.ACCENT_COLOR,`${e}`)}get defaultShowRemainingTime(){return this.hasAttribute(S.DEFAULT_SHOW_REMAINING_TIME)}set defaultShowRemainingTime(e){e?this.setAttribute(S.DEFAULT_SHOW_REMAINING_TIME,""):this.removeAttribute(S.DEFAULT_SHOW_REMAINING_TIME)}get playbackRates(){if(this.hasAttribute(S.PLAYBACK_RATES))return this.getAttribute(S.PLAYBACK_RATES).trim().split(/\s*,?\s+/).map(e=>Number(e)).filter(e=>!Number.isNaN(e)).sort((e,t)=>e-t)}set playbackRates(e){if(!e)return void this.removeAttribute(S.PLAYBACK_RATES);this.setAttribute(S.PLAYBACK_RATES,e.join(" "))}get forwardSeekOffset(){var e;return(e=Je(this.getAttribute(S.FORWARD_SEEK_OFFSET)))!=null?e:10}set forwardSeekOffset(e){this.setAttribute(S.FORWARD_SEEK_OFFSET,`${e}`)}get backwardSeekOffset(){var e;return(e=Je(this.getAttribute(S.BACKWARD_SEEK_OFFSET)))!=null?e:10}set backwardSeekOffset(e){this.setAttribute(S.BACKWARD_SEEK_OFFSET,`${e}`)}get defaultHiddenCaptions(){return this.hasAttribute(S.DEFAULT_HIDDEN_CAPTIONS)}set defaultHiddenCaptions(e){e?this.setAttribute(S.DEFAULT_HIDDEN_CAPTIONS,""):this.removeAttribute(S.DEFAULT_HIDDEN_CAPTIONS)}get defaultDuration(){return Je(this.getAttribute(S.DEFAULT_DURATION))}set defaultDuration(e){e==null?this.removeAttribute(S.DEFAULT_DURATION):this.setAttribute(S.DEFAULT_DURATION,`${e}`)}get playerInitTime(){return this.hasAttribute(y.PLAYER_INIT_TIME)?Je(this.getAttribute(y.PLAYER_INIT_TIME)):te(this,Ko)}set playerInitTime(e){e!=this.playerInitTime&&(e==null?this.removeAttribute(y.PLAYER_INIT_TIME):this.setAttribute(y.PLAYER_INIT_TIME,`${+e}`))}get playerSoftwareName(){var e;return(e=this.getAttribute(y.PLAYER_SOFTWARE_NAME))!=null?e:Gv}get playerSoftwareVersion(){var e;return(e=this.getAttribute(y.PLAYER_SOFTWARE_VERSION))!=null?e:Uu}get beaconCollectionDomain(){var e;return(e=this.getAttribute(y.BEACON_COLLECTION_DOMAIN))!=null?e:void 0}set beaconCollectionDomain(e){e!==this.beaconCollectionDomain&&(e?this.setAttribute(y.BEACON_COLLECTION_DOMAIN,e):this.removeAttribute(y.BEACON_COLLECTION_DOMAIN))}get maxResolution(){var e;return(e=this.getAttribute(y.MAX_RESOLUTION))!=null?e:void 0}set maxResolution(e){e!==this.maxResolution&&(e?this.setAttribute(y.MAX_RESOLUTION,e):this.removeAttribute(y.MAX_RESOLUTION))}get minResolution(){var e;return(e=this.getAttribute(y.MIN_RESOLUTION))!=null?e:void 0}set minResolution(e){e!==this.minResolution&&(e?this.setAttribute(y.MIN_RESOLUTION,e):this.removeAttribute(y.MIN_RESOLUTION))}get renditionOrder(){var e;return(e=this.getAttribute(y.RENDITION_ORDER))!=null?e:void 0}set renditionOrder(e){e!==this.renditionOrder&&(e?this.setAttribute(y.RENDITION_ORDER,e):this.removeAttribute(y.RENDITION_ORDER))}get programStartTime(){return Je(this.getAttribute(y.PROGRAM_START_TIME))}set programStartTime(e){e==null?this.removeAttribute(y.PROGRAM_START_TIME):this.setAttribute(y.PROGRAM_START_TIME,`${e}`)}get programEndTime(){return Je(this.getAttribute(y.PROGRAM_END_TIME))}set programEndTime(e){e==null?this.removeAttribute(y.PROGRAM_END_TIME):this.setAttribute(y.PROGRAM_END_TIME,`${e}`)}get assetStartTime(){return Je(this.getAttribute(y.ASSET_START_TIME))}set assetStartTime(e){e==null?this.removeAttribute(y.ASSET_START_TIME):this.setAttribute(y.ASSET_START_TIME,`${e}`)}get assetEndTime(){return Je(this.getAttribute(y.ASSET_END_TIME))}set assetEndTime(e){e==null?this.removeAttribute(y.ASSET_END_TIME):this.setAttribute(y.ASSET_END_TIME,`${e}`)}get extraSourceParams(){return this.hasAttribute(S.EXTRA_SOURCE_PARAMS)?[...new URLSearchParams(this.getAttribute(S.EXTRA_SOURCE_PARAMS)).entries()].reduce((e,[t,i])=>(e[t]=i,e),{}):x1}set extraSourceParams(e){e==null?this.removeAttribute(S.EXTRA_SOURCE_PARAMS):this.setAttribute(S.EXTRA_SOURCE_PARAMS,new URLSearchParams(e).toString())}get customDomain(){var e;return(e=this.getAttribute(y.CUSTOM_DOMAIN))!=null?e:void 0}set customDomain(e){e!==this.customDomain&&(e?this.setAttribute(y.CUSTOM_DOMAIN,e):this.removeAttribute(y.CUSTOM_DOMAIN))}get envKey(){var e;return(e=pa(this,y.ENV_KEY))!=null?e:void 0}set envKey(e){this.setAttribute(y.ENV_KEY,`${e}`)}get noVolumePref(){return this.hasAttribute(S.NO_VOLUME_PREF)}set noVolumePref(e){e?this.setAttribute(S.NO_VOLUME_PREF,""):this.removeAttribute(S.NO_VOLUME_PREF)}get debug(){return pa(this,y.DEBUG)!=null}set debug(e){e?this.setAttribute(y.DEBUG,""):this.removeAttribute(y.DEBUG)}get disableTracking(){return pa(this,y.DISABLE_TRACKING)!=null}set disableTracking(e){this.toggleAttribute(y.DISABLE_TRACKING,!!e)}get disableCookies(){return pa(this,y.DISABLE_COOKIES)!=null}set disableCookies(e){e?this.setAttribute(y.DISABLE_COOKIES,""):this.removeAttribute(y.DISABLE_COOKIES)}get streamType(){var e,t,i;return(i=(t=this.getAttribute(y.STREAM_TYPE))!=null?t:(e=this.media)==null?void 0:e.streamType)!=null?i:ie.UNKNOWN}set streamType(e){this.setAttribute(y.STREAM_TYPE,`${e}`)}get defaultStreamType(){var e,t,i;return(i=(t=this.getAttribute(S.DEFAULT_STREAM_TYPE))!=null?t:(e=this.mediaController)==null?void 0:e.getAttribute(S.DEFAULT_STREAM_TYPE))!=null?i:ie.ON_DEMAND}set defaultStreamType(e){e?this.setAttribute(S.DEFAULT_STREAM_TYPE,e):this.removeAttribute(S.DEFAULT_STREAM_TYPE)}get targetLiveWindow(){var e,t;return this.hasAttribute(S.TARGET_LIVE_WINDOW)?+this.getAttribute(S.TARGET_LIVE_WINDOW):(t=(e=this.media)==null?void 0:e.targetLiveWindow)!=null?t:Number.NaN}set targetLiveWindow(e){e==this.targetLiveWindow||Number.isNaN(e)&&Number.isNaN(this.targetLiveWindow)||(e==null?this.removeAttribute(S.TARGET_LIVE_WINDOW):this.setAttribute(S.TARGET_LIVE_WINDOW,`${+e}`))}get liveEdgeStart(){var e;return(e=this.media)==null?void 0:e.liveEdgeStart}get startTime(){return Je(pa(this,y.START_TIME))}set startTime(e){this.setAttribute(y.START_TIME,`${e}`)}get preferPlayback(){let e=this.getAttribute(y.PREFER_PLAYBACK);if(e===At.MSE||e===At.NATIVE)return e}set preferPlayback(e){e!==this.preferPlayback&&(e===At.MSE||e===At.NATIVE?this.setAttribute(y.PREFER_PLAYBACK,e):this.removeAttribute(y.PREFER_PLAYBACK))}get metadata(){var e;return(e=this.media)==null?void 0:e.metadata}set metadata(e){if(we(this,Ee,Ai).call(this),!this.media)return void ot("underlying media element missing when trying to set metadata. metadata will not be set.");this.media.metadata={...Vv(this),...e}}get _hlsConfig(){var e;return(e=this.media)==null?void 0:e._hlsConfig}set _hlsConfig(e){if(we(this,Ee,Ai).call(this),!this.media)return void ot("underlying media element missing when trying to set _hlsConfig. _hlsConfig will not be set.");this.media._hlsConfig=e}async addCuePoints(e){var t;return we(this,Ee,Ai).call(this),this.media?(t=this.media)==null?void 0:t.addCuePoints(e):void ot("underlying media element missing when trying to addCuePoints. cuePoints will not be added.")}get activeCuePoint(){var e;return(e=this.media)==null?void 0:e.activeCuePoint}get cuePoints(){var e,t;return(t=(e=this.media)==null?void 0:e.cuePoints)!=null?t:[]}addChapters(e){var t;return we(this,Ee,Ai).call(this),this.media?(t=this.media)==null?void 0:t.addChapters(e):void ot("underlying media element missing when trying to addChapters. chapters will not be added.")}get activeChapter(){var e;return(e=this.media)==null?void 0:e.activeChapter}get chapters(){var e,t;return(t=(e=this.media)==null?void 0:e.chapters)!=null?t:[]}getStartDate(){var e;return(e=this.media)==null?void 0:e.getStartDate()}get currentPdt(){var e;return(e=this.media)==null?void 0:e.currentPdt}get tokens(){let e=this.getAttribute(S.PLAYBACK_TOKEN),t=this.getAttribute(S.DRM_TOKEN),i=this.getAttribute(S.THUMBNAIL_TOKEN),a=this.getAttribute(S.STORYBOARD_TOKEN);return{...te(this,Yo),...e!=null?{playback:e}:{},...t!=null?{drm:t}:{},...i!=null?{thumbnail:i}:{},...a!=null?{storyboard:a}:{}}}set tokens(e){Vt(this,Yo,e!=null?e:{})}get playbackToken(){var e;return(e=this.getAttribute(S.PLAYBACK_TOKEN))!=null?e:void 0}set playbackToken(e){this.setAttribute(S.PLAYBACK_TOKEN,`${e}`)}get drmToken(){var e;return(e=this.getAttribute(S.DRM_TOKEN))!=null?e:void 0}set drmToken(e){this.setAttribute(S.DRM_TOKEN,`${e}`)}get thumbnailToken(){var e;return(e=this.getAttribute(S.THUMBNAIL_TOKEN))!=null?e:void 0}set thumbnailToken(e){this.setAttribute(S.THUMBNAIL_TOKEN,`${e}`)}get storyboardToken(){var e;return(e=this.getAttribute(S.STORYBOARD_TOKEN))!=null?e:void 0}set storyboardToken(e){this.setAttribute(S.STORYBOARD_TOKEN,`${e}`)}addTextTrack(e,t,i,a){var r;let n=(r=this.media)==null?void 0:r.nativeEl;if(n)return pl(n,e,t,i,a)}removeTextTrack(e){var t;let i=(t=this.media)==null?void 0:t.nativeEl;if(i){let a;return void((a=Array.prototype.find.call(i.querySelectorAll("track"),r=>r.track===e))==null||a.remove())}}get textTracks(){var e;return(e=this.media)==null?void 0:e.textTracks}get castReceiver(){var e;return(e=this.getAttribute(S.CAST_RECEIVER))!=null?e:void 0}set castReceiver(e){e!==this.castReceiver&&(e?this.setAttribute(S.CAST_RECEIVER,e):this.removeAttribute(S.CAST_RECEIVER))}get castCustomData(){var e;return(e=this.media)==null?void 0:e.castCustomData}set castCustomData(e){if(!this.media)return void ot("underlying media element missing when trying to set castCustomData. castCustomData will not be set.");this.media.castCustomData=e}get noTooltips(){return this.hasAttribute(S.NO_TOOLTIPS)}set noTooltips(e){if(!e)return void this.removeAttribute(S.NO_TOOLTIPS);this.setAttribute(S.NO_TOOLTIPS,"")}get proudlyDisplayMuxBadge(){return this.hasAttribute(S.PROUDLY_DISPLAY_MUX_BADGE)}set proudlyDisplayMuxBadge(e){e?this.setAttribute(S.PROUDLY_DISPLAY_MUX_BADGE,""):this.removeAttribute(S.PROUDLY_DISPLAY_MUX_BADGE)}};function pa(e,t){return e.media?e.media.getAttribute(t):e.getAttribute(t)}Ko=new WeakMap,$o=new WeakMap,Yo=new WeakMap,ha=new WeakMap,Go=new WeakMap,ur=new WeakMap,Ee=new WeakSet,Ai=function(){var e,t,i,a;if(!te(this,$o)){Vt(this,$o,!0),we(this,Ee,ma).call(this);try{if(customElements.upgrade(this.mediaTheme),!(this.mediaTheme instanceof Xe.HTMLElement))throw""}catch{ot("<media-theme> failed to upgrade!")}try{if(customElements.upgrade(this.media),!(this.media instanceof Wd))throw""}catch{ot("<mux-video> failed to upgrade!")}try{if(customElements.upgrade(this.mediaController),!(this.mediaController instanceof Nh))throw""}catch{ot("<media-controller> failed to upgrade!")}this.init(),we(this,Ee,qv).call(this),we(this,Ee,Kv).call(this),we(this,Ee,$v).call(this),Vt(this,ha,(t=(e=this.mediaController)==null?void 0:e.hasAttribute(V.USER_INACTIVE))==null||t),we(this,Ee,Yv).call(this),(i=this.media)==null||i.addEventListener("streamtypechange",()=>we(this,Ee,ma).call(this)),(a=this.media)==null||a.addEventListener("loadstart",()=>we(this,Ee,ma).call(this))}},Fv=function(){var e,t;try{(e=window==null?void 0:window.CSS)==null||e.registerProperty({name:"--media-primary-color",syntax:"<color>",inherits:!0}),(t=window==null?void 0:window.CSS)==null||t.registerProperty({name:"--media-secondary-color",syntax:"<color>",inherits:!0})}catch{}},Fu=function(e){Object.assign(te(this,ur),e),we(this,Ee,ma).call(this)},ma=function(e={}){var t,i,a,r,n,s,o;let l;r=T1((t={...te(this,ur),...e},{src:!this.playbackId&&this.src,playbackId:this.playbackId,hasSrc:!!this.playbackId||!!this.src||!!this.currentSrc,poster:this.poster,storyboard:this.storyboard,storyboardSrc:this.getAttribute(S.STORYBOARD_SRC),placeholder:this.getAttribute("placeholder"),themeTemplate:(function(d){var u,c;let m=d.theme;if(m){let p=(c=(u=d.getRootNode())==null?void 0:u.getElementById)==null?void 0:c.call(u,m);if(p&&p instanceof HTMLTemplateElement)return p;m.startsWith("media-theme-")||(m=`media-theme-${m}`);let b=Xe.customElements.get(m);if(b!=null&&b.template)return b.template}})(this),thumbnailTime:!this.tokens.thumbnail&&this.thumbnailTime,autoplay:this.autoplay,crossOrigin:this.crossOrigin,loop:this.loop,noHotKeys:this.hasAttribute(S.NOHOTKEYS),hotKeys:this.getAttribute(S.HOTKEYS),muted:this.muted,paused:this.paused,preload:this.preload,envKey:this.envKey,preferCmcd:this.preferCmcd,debug:this.debug,disableTracking:this.disableTracking,disableCookies:this.disableCookies,tokens:this.tokens,beaconCollectionDomain:this.beaconCollectionDomain,maxResolution:this.maxResolution,minResolution:this.minResolution,programStartTime:this.programStartTime,programEndTime:this.programEndTime,assetStartTime:this.assetStartTime,assetEndTime:this.assetEndTime,renditionOrder:this.renditionOrder,metadata:this.metadata,playerInitTime:this.playerInitTime,playerSoftwareName:this.playerSoftwareName,playerSoftwareVersion:this.playerSoftwareVersion,startTime:this.startTime,preferPlayback:this.preferPlayback,audio:this.audio,defaultStreamType:this.defaultStreamType,targetLiveWindow:this.getAttribute(y.TARGET_LIVE_WINDOW),streamType:Bu(this.getAttribute(y.STREAM_TYPE)),primaryColor:this.getAttribute(S.PRIMARY_COLOR),secondaryColor:this.getAttribute(S.SECONDARY_COLOR),accentColor:this.getAttribute(S.ACCENT_COLOR),forwardSeekOffset:this.forwardSeekOffset,backwardSeekOffset:this.backwardSeekOffset,defaultHiddenCaptions:this.defaultHiddenCaptions,defaultDuration:this.defaultDuration,defaultShowRemainingTime:this.defaultShowRemainingTime,hideDuration:(s=this,(l=(o=s.mediaController)==null?void 0:o.querySelector("media-time-display"))&&getComputedStyle(l).getPropertyValue("--media-duration-display-display").trim()==="none"),playbackRates:this.getAttribute(S.PLAYBACK_RATES),customDomain:(i=this.getAttribute(y.CUSTOM_DOMAIN))!=null?i:void 0,title:this.getAttribute(S.TITLE),videoTitle:(a=this.getAttribute(S.VIDEO_TITLE))!=null?a:this.getAttribute(S.TITLE),novolumepref:this.hasAttribute(S.NO_VOLUME_PREF),castReceiver:this.castReceiver,proudlyDisplayMuxBadge:this.hasAttribute(S.PROUDLY_DISPLAY_MUX_BADGE),...t,extraSourceParams:this.extraSourceParams})),n=this.shadowRoot,r.renderInto(n)},qv=function(){let e=t=>{var i,a;if(!(t!=null&&t.startsWith("theme-")))return;let r=t.replace(/^theme-/,"");if(Vu.includes(r))return;let n=this.getAttribute(t);n!=null?(i=this.mediaTheme)==null||i.setAttribute(r,n):(a=this.mediaTheme)==null||a.removeAttribute(r)};new MutationObserver(t=>{for(let{attributeName:i}of t)e(i)}).observe(this,{attributes:!0}),this.getAttributeNames().forEach(e)},Kv=function(){var e;this.addEventListener("error",t=>{let{detail:i}=t;if(i instanceof L||(i=new L(i.message,i.code,i.fatal)),!(i!=null&&i.fatal)){ni(i),i.data&&ni(`${i.name} data:`,i.data);return}let a=Uv(i,!1);a.message&&Dv(a),ot(i),i.data&&ot(`${i.name} data:`,i.data),we(this,Ee,Fu).call(this,{isDialogOpen:!0})}),this.media&&(this.media.errorTranslator=(t={})=>{var i,a,r;if(!(((i=this.media)==null?void 0:i.error)instanceof L))return t;let n=Uv((a=this.media)==null?void 0:a.error,!1);return{player_error_code:(r=this.media)==null?void 0:r.error.code,player_error_message:n.message?String(n.message):t.player_error_message,player_error_context:n.context?String(n.context):t.player_error_context}}),(e=this.media)==null||e.addEventListener("error",t=>{var i,a;let{detail:r}=t;if(!r){let{message:n,code:s}=(a=(i=this.media)==null?void 0:i.error)!=null?a:{};r=new L(n,s)}r!=null&&r.fatal&&this.dispatchEvent(new CustomEvent("error",{detail:r}))})},$v=function(){var e,t,i,a;let r=()=>we(this,Ee,ma).call(this);(t=(e=this.media)==null?void 0:e.textTracks)==null||t.addEventListener("addtrack",r),(a=(i=this.media)==null?void 0:i.textTracks)==null||a.addEventListener("removetrack",r)},Yv=function(){var e,t;if(!/Firefox/i.test(navigator.userAgent))return;let i,a=new WeakMap,r=()=>this.streamType===ie.LIVE&&!this.secondaryColor&&this.offsetWidth>=800,n=(l,d,u=!1)=>{r()||Array.from(l&&l.activeCues||[]).forEach(c=>{if(!(!c.snapToLines||c.line<-5||c.line>=0&&c.line<10))if(!d||this.paused){let m=c.text.split(`
`).length,p=-3;this.streamType===ie.LIVE&&(p=-2);let b=p-m;if(c.line===b&&!u)return;a.has(c)||a.set(c,c.line),c.line=b}else setTimeout(()=>{c.line=a.get(c)||"auto"},500)})},s=()=>{var l,d;n(i,(d=(l=this.mediaController)==null?void 0:l.hasAttribute(V.USER_INACTIVE))!=null&&d)},o=()=>{var l,d;let u=Array.from(((d=(l=this.mediaController)==null?void 0:l.media)==null?void 0:d.textTracks)||[]).filter(c=>["subtitles","captions"].includes(c.kind)&&c.mode==="showing")[0];u!==i&&(i==null||i.removeEventListener("cuechange",s)),(i=u)==null||i.addEventListener("cuechange",s),n(i,te(this,ha))};o(),(e=this.textTracks)==null||e.addEventListener("change",o),(t=this.textTracks)==null||t.addEventListener("addtrack",o),this.addEventListener("userinactivechange",()=>{var l,d;let u=(d=(l=this.mediaController)==null?void 0:l.hasAttribute(V.USER_INACTIVE))==null||d;te(this,ha)!==u&&(Vt(this,ha,u),n(i,te(this,ha)))})},Xe.customElements.get("mux-player")||(Xe.customElements.define("mux-player",Qv),Xe.MuxPlayerElement=Qv);var Zv=parseInt(lt.version)>=19,zv={className:"class",classname:"class",htmlFor:"for",crossOrigin:"crossorigin",viewBox:"viewBox",playsInline:"playsinline",autoPlay:"autoplay",playbackRate:"playbackrate"},P1=e=>e==null,U1=(e,t)=>!P1(t)&&e in t,B1=e=>e.replace(/[A-Z]/g,t=>"-".concat(t.toLowerCase())),W1=(e,t)=>{if(!(!Zv&&typeof t=="boolean"&&!t)){if(U1(e,zv))return zv[e];if(t!==void 0)return/[A-Z]/.test(e)?B1(e):e}},H1=(e,t)=>Zv||typeof e!="boolean"?e:"",V1=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Object.entries(e).reduce((t,i)=>{let[a,r]=i,n=W1(a,r);if(!n)return t;let s=H1(r,a);return t[n]=s,t},{})},F1=function(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];let a=(0,lt.useRef)(null);return(0,lt.useEffect)(()=>{t.forEach(r=>{r&&(typeof r=="function"?r(a.current):r.current=a.current)})},[t]),a},q1=Object.prototype.hasOwnProperty,K1=(e,t)=>{if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(Array.isArray(e))return!!Array.isArray(t)&&e.length===t.length&&e.some((r,n)=>t[n]===r);let i=Object.keys(e),a=Object.keys(t);if(i.length!==a.length)return!1;for(let r=0;r<i.length;r++)if(!q1.call(t,i[r])||!Object.is(e[i[r]],t[i[r]]))return!1;return!0},Xv=(e,t,i)=>!K1(t,e[i]),$1=(e,t,i)=>{e[i]=t},Kt=function(e,t,i){let a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:$1,r=arguments.length>4&&arguments[4]!==void 0?arguments[4]:Xv;return(0,lt.useEffect)(()=>{let n=i==null?void 0:i.current;n&&r(n,t,e)&&a(n,t,e)},[i==null?void 0:i.current,t])},Y1=(()=>{try{return"3.4.0"}catch{}return"UNKNOWN"})(),G1=lt.forwardRef((e,t)=>{let{children:i,...a}=e;return lt.createElement("mux-player",V1({...a,ref:t}),i)}),me=(e,t,i)=>(0,lt.useEffect)(()=>{let a=t==null?void 0:t.current;if(!(!a||!i))return a.addEventListener(e,i),()=>{a.removeEventListener(e,i)}},[t==null?void 0:t.current,i]),j1=(e,t)=>{let{onAbort:i,onCanPlay:a,onCanPlayThrough:r,onEmptied:n,onLoadStart:s,onLoadedData:o,onLoadedMetadata:l,onProgress:d,onDurationChange:u,onVolumeChange:c,onRateChange:m,onResize:p,onWaiting:b,onPlay:g,onPlaying:E,onTimeUpdate:v,onPause:T,onSeeking:A,onSeeked:k,onStalled:R,onSuspend:w,onEnded:I,onError:C,onCuePointChange:x,onCuePointsChange:F,onChapterChange:j,metadata:be,tokens:Ue,paused:et,playbackId:Se,playbackRates:Be,currentTime:$e,themeProps:Ve,extraSourceParams:oi,castCustomData:ki,_hlsConfig:$t,...cr}=t;return Kt("playbackRates",Be,e),Kt("metadata",be,e),Kt("extraSourceParams",oi,e),Kt("_hlsConfig",$t,e),Kt("themeProps",Ve,e),Kt("tokens",Ue,e),Kt("playbackId",Se,e),Kt("castCustomData",ki,e),Kt("paused",et,e,(Ye,Yt)=>{Yt!=null&&(Yt?Ye.pause():Ye.play())},(Ye,Yt,jo)=>(!Ye.hasAttribute("autoplay")||!!Ye.hasPlayed)&&Xv(Ye,Yt,jo)),Kt("currentTime",$e,e,(Ye,Yt)=>{Yt!=null&&(Ye.currentTime=Yt)}),me("abort",e,i),me("canplay",e,a),me("canplaythrough",e,r),me("emptied",e,n),me("loadstart",e,s),me("loadeddata",e,o),me("loadedmetadata",e,l),me("progress",e,d),me("durationchange",e,u),me("volumechange",e,c),me("ratechange",e,m),me("resize",e,p),me("waiting",e,b),me("play",e,g),me("playing",e,E),me("timeupdate",e,v),me("pause",e,T),me("seeking",e,A),me("seeked",e,k),me("stalled",e,R),me("suspend",e,w),me("ended",e,I),me("error",e,C),me("cuepointchange",e,x),me("cuepointschange",e,F),me("chapterchange",e,j),[cr]},Q1=lt.forwardRef((e,t)=>{var i;let a=(0,lt.useRef)(null),r=F1(a,t),[n]=j1(a,e),[s]=(0,lt.useState)((i=e.playerInitTime)!=null?i:fl());return lt.createElement(G1,{ref:r,defaultHiddenCaptions:e.defaultHiddenCaptions,playerSoftwareName:"mux-player-react",playerSoftwareVersion:Y1,playerInitTime:s,...n})})}}]);
