import{a as Rt,f as xt$1,i as R,n as At$1,o as de,r as Bt,s as j}from"./chunk-gB6uPMjv.js";import{$ as IS,$t as Uv,A as Cj,Ai as yi$1,B as Ej,Cr as kj,Di as y3,Dn as _e$1,Dt as Pf,Et as P8,Fn as b,Gn as de$1,Gr as p3,Gt as T,I as E,Ii as zt$1,It as R_,J as H2,Jn as eS,K as Ge,Kn as dr,Lr as nc,Mi as yp,N as Dg,Ni as z,Nn as am,Nt as Ql,Ot as Pt,Pn as at,Pr as mo$1,Pt as R$1,Q as I,Qt as Ug,Rn as bg,Si as xe,T as C,Ti as xr,Tt as Ox,U as G,Ur as od,V as F,Vn as cm,Vr as o2,X as H_,Xr as q_,Xt as U_,Y as HP,Yn as ei,Z as Hv,Zn as el,Zt as Ud,_n as Z,at as J_,b as B,c as $$1,ct as K_,d as $c,dr as ii,ei as re,gi as w,gr as j_,h as AP,ht as Me,in as W_,ir as h,lr as hf,mi as ut,mr as jP,nt as J$1,oi as tS,or as h9,p as $e,pi as un$1,q as H,qr as q,tn as Vi$1,tr as g,u as $P,ut as L,v as Ae$1,vr as k,vt as NS,wt as Om,xn as Zi,xt as O,z as Eg,zt as S}from"./main-46SGW6YW.js";var ln=(()=>{class n{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,o){this._renderer=e,this._elementRef=o}setProperty(e,o){this._renderer.setProperty(this._elementRef.nativeElement,e,o)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty(`disabled`,e)}static ɵfac=function(o){return new(o||n)(de$1(mo$1),de$1(ei))};static ɵdir=ii({type:n})}return n})();var dn=(()=>{class n extends ln{static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵdir=ii({type:n,features:[$$1]})}return n})();var wt=new I(``);var Xn={provide:wt,useExisting:el(()=>un),multi:!0};function Kn(){let n=xr()?xr().getUserAgent():``;return/android (\d+)/.test(n.toLowerCase())}var Jn=new I(``);var un=(()=>{class n extends ln{_compositionMode;_composing=!1;constructor(e,o,i){super(e,o),this._compositionMode=i,this._compositionMode??=!Kn()}writeValue(e){let o=e??``;this.setProperty(`value`,o)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static ɵfac=function(o){return new(o||n)(de$1(mo$1),de$1(ei),de$1(Jn,8))};static ɵdir=ii({type:n,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(o,i){o&1&&W_(`input`,function(a){return i._handleInput(a.target.value)})(`blur`,function(){return i.onTouched()})(`compositionstart`,function(){return i._compositionStart()})(`compositionend`,function(a){return i._compositionEnd(a.target.value)})},standalone:!1,features:[p3([Xn]),$$1]})}return n})();function Ce(n){return n==null||_e(n)===0}function _e(n){return n==null?null:Array.isArray(n)||typeof n==`string`?n.length:n instanceof Set?n.size:null}var Nt=new I(``);var te=new I(``);var to=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var be=class{static min(t){return eo(t)}static max(t){return no(t)}static required(t){return cn(t)}static requiredTrue(t){return oo(t)}static email(t){return io(t)}static minLength(t){return ro(t)}static maxLength(t){return so(t)}static pattern(t){return ao(t)}static nullValidator(t){return $t()}static compose(t){return mn(t)}static composeAsync(t){return vn(t)}};function eo(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<n?{min:{min:n,actual:t.value}}:null}}function no(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>n?{max:{max:n,actual:t.value}}:null}}function cn(n){return Ce(n.value)?{required:!0}:null}function oo(n){return n.value===!0?null:{required:!0}}function io(n){return Ce(n.value)||to.test(n.value)?null:{email:!0}}function ro(n){return t=>{let e=t.value?.length??_e(t.value);return e===null||e===0?null:e<n?{minlength:{requiredLength:n,actualLength:e}}:null}}function so(n){return t=>{let e=t.value?.length??_e(t.value);return e!==null&&e>n?{maxlength:{requiredLength:n,actualLength:e}}:null}}function ao(n){if(!n)return $t;let t,e;return typeof n==`string`?(e=``,n.charAt(0)!==`^`&&(e+=`^`),e+=n,n.charAt(n.length-1)!==`$`&&(e+=`$`),t=new RegExp(e)):(e=n.toString(),t=n),o=>{if(Ce(o.value))return null;let i=o.value;return t.test(i)?null:{pattern:{requiredPattern:e,actualValue:i}}}}function $t(n){return null}function pn(n){return n!=null}function hn(n){return dr(n)?yi$1(n):n}function gn(n){let t={};return n.forEach(e=>{t=e!=null?w(w({},t),e):t}),Object.keys(t).length===0?null:t}function fn(n,t){return t.map(e=>e(n))}function lo(n){return!n.validate}function bn(n){return n.map(t=>lo(t)?t:e=>t.validate(e))}function mn(n){if(!n)return null;let t=n.filter(pn);return t.length==0?null:function(e){return gn(fn(e,t))}}function yn(n){return n!=null?mn(bn(n)):null}function vn(n){if(!n)return null;let t=n.filter(pn);return t.length==0?null:function(e){let o=fn(e,t).map(hn);return H2(o).pipe(at(gn))}}function Cn(n){return n!=null?vn(bn(n)):null}function tn(n,t){return n===null?[t]:Array.isArray(n)?[...n,t]:[n,t]}function _n(n){return n._rawValidators}function Dn(n){return n._rawAsyncValidators}function me(n){return n?Array.isArray(n)?n:[n]:[]}function zt(n,t){return Array.isArray(n)?n.includes(t):n===t}function en(n,t){let e=me(t);return me(n).forEach(i=>{zt(e,i)||e.push(i)}),e}function nn(n,t){return me(t).filter(e=>!zt(n,e))}var Wt=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=yn(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=Cn(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}};var nt=class extends Wt{name;get formDirective(){return null}get path(){return null}};var It=`VALID`;var Ht=`INVALID`;var ht=`PENDING`;var Et=`DISABLED`;var K=class{};var qt=class extends K{value;source;constructor(t,e){super(),this.value=t,this.source=e}};var At=class extends K{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}};var St=class extends K{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}};var gt=class extends K{status;source;constructor(t,e){super(),this.status=t,this.source=e}};var ye=class extends K{source;constructor(t){super(),this.source=t}};var ft=class extends K{source;constructor(t){super(),this.source=t}};function In(n){return(ee(n)?n.validators:n)||null}function uo(n){return Array.isArray(n)?yn(n):n||null}function En(n,t){return(ee(t)?t.asyncValidators:n)||null}function co(n){return Array.isArray(n)?Cn(n):n||null}function ee(n){return n!=null&&!Array.isArray(n)&&typeof n==`object`}function po(n,t,e){let o=n.controls;if(!(t?Object.keys(o):o).length)throw new b(1e3,``);if(!An(o,e))throw new b(1001,``)}function ho(n,t,e){n._forEachChild((o,i)=>{if(e[i]===void 0)throw new b(-1002,``)})}var go=Symbol();var Yt=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=G(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this[go]=!0,this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return Vi$1(this.statusReactive)}set status(t){Vi$1(()=>this.statusReactive.set(t))}_status=ut(()=>this.statusReactive());statusReactive=G(void 0);get valid(){return this.status===It}get invalid(){return this.status===Ht}get pending(){return this.status===ht}get disabled(){return this.status===Et}get enabled(){return this.status!==Et}errors;get pristine(){return Vi$1(this.pristineReactive)}set pristine(t){Vi$1(()=>this.pristineReactive.set(t))}_pristine=ut(()=>this.pristineReactive());pristineReactive=G(!0);get dirty(){return!this.pristine}get touched(){return Vi$1(this.touchedReactive)}set touched(t){Vi$1(()=>this.touchedReactive.set(t))}_touched=ut(()=>this.touchedReactive());touchedReactive=G(!1);get untouched(){return!this.touched}_events=new xe;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(en(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(en(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(nn(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(nn(t,this._rawAsyncValidators))}hasValidator(t){return zt(this._rawValidators,t)}hasAsyncValidator(t){return zt(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let o=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(re(w({},t),{sourceControl:o})),e&&t.emitEvent!==!1&&this._events.next(new St(!0,o))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let o=t.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:o})}),t.onlySelf||this._parent?._updateTouched(t,o),e&&t.emitEvent!==!1&&this._events.next(new St(!1,o))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let o=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(re(w({},t),{sourceControl:o})),e&&t.emitEvent!==!1&&this._events.next(new At(!1,o))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let o=t.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,o),e&&t.emitEvent!==!1&&this._events.next(new At(!0,o))}markAsPending(t={}){this.status=ht;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new gt(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(re(w({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=Et,this.errors=null,this._forEachChild(i=>{i.disable(re(w({},t),{onlySelf:!0}))}),this._updateValue();let o=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new qt(this.value,o)),this._events.next(new gt(this.status,o)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(re(w({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=It,this._forEachChild(o=>{o.enable(re(w({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(re(w({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(o=>o(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let o=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===It||this.status===ht)&&this._runAsyncValidator(o,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new qt(this.value,e)),this._events.next(new gt(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(re(w({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Et:It}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=ht,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let o=hn(this.asyncValidator(this));this._asyncValidationSubscription=o.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(`.`)),e.length===0)?null:e.reduce((o,i)=>o&&o._find(i),this)}getError(t,e){let o=e?this.get(e):this;return o?.errors?o.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,o){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||o)&&this._events.next(new gt(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,o)}_initObservables(){this.valueChanges=new zt$1,this.statusChanges=new zt$1}_calculateStatus(){return this._allControlsDisabled()?Et:this.errors?Ht:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(ht)?ht:this._anyControlsHaveStatus(Ht)?Ht:It}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let o=!this._anyControlsDirty(),i=this.pristine!==o;this.pristine=o,t.onlySelf||this._parent?._updatePristine(t,e),i&&this._events.next(new At(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new St(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){ee(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=uo(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=co(this._rawAsyncValidators)}_updateHasRequiredValidator(){Vi$1(()=>this._hasRequired.set(this.hasValidator(be.required)))}};function An(n,t){return Object.hasOwn(n,t)}function fo(n){return n.tagName===`INPUT`||n.tagName===`SELECT`||n.tagName===`TEXTAREA`}function bo(n,t,e,o){switch(e){case`name`:n.setAttribute(t,e,o);break;case`disabled`:case`readonly`:case`required`:o?n.setAttribute(t,e,``):n.removeAttribute(t,e);break;case`max`:case`min`:case`minLength`:case`maxLength`:o!==void 0?n.setAttribute(t,e,o.toString()):n.removeAttribute(t,e)}}var ve=class{kind;context;control;message;constructor({kind:t,context:e,control:o}){this.kind=t,this.context=e,this.control=o}};var mo=new I(``);var xt=new I(``,{factory:()=>ne});var ne=`always`;function Sn(n,t){return[...t.path,n]}function Zt(n,t,e=ne){De(n,t),t.valueAccessor.writeValue(n.value),(n.disabled||e===`always`)&&t.valueAccessor.setDisabledState?.(n.disabled),vo(n,t),_o(n,t),Co(n,t),yo(n,t)}function Qt(n,t,e=!0){let o=()=>{};t?.valueAccessor?.registerOnChange(o),t?.valueAccessor?.registerOnTouched(o),Kt(n,t),n&&(t._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function Xt(n,t){n.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function yo(n,t){if(t.valueAccessor.setDisabledState){let e=o=>{t.valueAccessor.setDisabledState(o)};n.registerOnDisabledChange(e),t._registerOnDestroy(()=>{n._unregisterOnDisabledChange(e)})}}function De(n,t){let e=_n(n);t.validator!==null?n.setValidators(tn(e,t.validator)):typeof e==`function`&&n.setValidators([e]);let o=Dn(n);t.asyncValidator!==null?n.setAsyncValidators(tn(o,t.asyncValidator)):typeof o==`function`&&n.setAsyncValidators([o]);let i=()=>n.updateValueAndValidity();Xt(t._rawValidators,i),Xt(t._rawAsyncValidators,i)}function Kt(n,t){let e=!1;if(n!==null){if(t.validator!==null){let i=_n(n);if(Array.isArray(i)&&i.length>0){let r=i.filter(a=>a!==t.validator);r.length!==i.length&&(e=!0,n.setValidators(r))}}if(t.asyncValidator!==null){let i=Dn(n);if(Array.isArray(i)&&i.length>0){let r=i.filter(a=>a!==t.asyncValidator);r.length!==i.length&&(e=!0,n.setAsyncValidators(r))}}}let o=()=>{};return Xt(t._rawValidators,o),Xt(t._rawAsyncValidators,o),e}function vo(n,t){t.valueAccessor.registerOnChange(e=>{n._pendingValue=e,n._pendingChange=!0,n._pendingDirty=!0,n.updateOn===`change`&&Vn(n,t)})}function Co(n,t){t.valueAccessor.registerOnTouched(()=>{n._pendingTouched=!0,n.updateOn===`blur`&&n._pendingChange&&Vn(n,t),n.updateOn!==`submit`&&n.markAsTouched()})}function Vn(n,t){n._pendingDirty&&n.markAsDirty(),n.setValue(n._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(n._pendingValue),n._pendingChange=!1}function _o(n,t){let e=(o,i)=>{t.valueAccessor.writeValue(o),i&&t.viewToModelUpdate(o)};n.registerOnChange(e),t._registerOnDestroy(()=>{n._unregisterOnChange(e)})}function Do(n,t){De(n,t)}function Io(n,t){return Kt(n,t)}function Ie(n,t){if(!Object.hasOwn(n,`model`))return!1;let e=n.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function Eo(n){return Object.getPrototypeOf(n.constructor)===dn}function Ao(n,t){n._syncPendingControls(),t.forEach(e=>{let o=e.control;o.updateOn===`submit`&&o._pendingChange&&(e.viewToModelUpdate(o._pendingValue),o._pendingChange=!1)})}function So(n,t){if(!t)return null;let e,o,i;return t.forEach(r=>{r.constructor===un?e=r:Eo(r)?o=r:i=r}),i||o||e||null}function Vo(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var Mo=(()=>{class n{_validator=$t;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let o=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(o),this._validator=this._enabled?this.createValidator(o):$t,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static ɵfac=function(o){return new(o||n)};static ɵdir=ii({type:n,features:[od]})}return n})();var wo={provide:Nt,useExisting:el(()=>Mn),multi:!0};var Mn=(()=>{class n extends Mo{required;inputName=`required`;normalizeInput=eS;createValidator=e=>cn;enabled(e){return e}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵdir=ii({type:n,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(o,i){o&2&&k(`required`,i._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[p3([wo]),$$1]})}return n})();var Ee={provide:mo,useFactory:()=>{let n=S($,{self:!0});return{setParseErrors:t=>{n.setParseErrorSource(t)},set onReset(t){n.onReset=t}}}};var $=class extends Wt{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof ft&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=So(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(t,e,o){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=o,this.injector?.get($e)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.control,e=this.injector?.get(Om);if(!t||!e)return;let o=e.markForCheck.bind(e);if(this.subscription=new Me,this.subscription.add(()=>this.discardPendingCustomValue(t)),typeof t.registerOnChange==`function`){let i=(r,a)=>{this.discardPendingCustomValue(t),a&&this.viewToModelUpdate(r),o()};t.registerOnChange(i),this.subscription.add(()=>t._unregisterOnChange(i))}this.subscription.add(t.valueChanges.subscribe(o)),this.subscription.add(t.statusChanges.subscribe(o)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=t.events.subscribe(i=>{i instanceof ft&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&t.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(i=>{let r=this.control;r&&(r._pendingValue=i,r._pendingChange=!0,r._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,r.updateOn===`change`&&this.updateControlFromCustom(r))}),t.listenToCustomControlOutput(`touch`,()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn===`blur`&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!==`submit`&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=fo(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof Mn))}updateControlFromCustom(t){let e=t._pendingValue;t._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),t._pendingDirty&&t.markAsDirty(),t.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(t.value)}discardPendingCustomValue(t){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),t._pendingValue=t.value,t._pendingChange=!1,t._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(t,e){if(!this.isCustomControlBased)return;let o=this.control,i=this.customControlBindings;if(!o||!i)return;this.hasPendingCustomValue&&!o._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),Object.is(i.value,o.value)||(this.discardPendingCustomValue(o),i.value=o.value,t.setCustomControlModelInput(o.value)),this.bindControlProperty(t,i,`touched`,o.touched),this.bindControlProperty(t,i,`dirty`,o.dirty),this.bindControlProperty(t,i,`valid`,o.valid),this.bindControlProperty(t,i,`invalid`,o.invalid),this.bindControlProperty(t,i,`pending`,o.pending),this.bindControlProperty(t,i,`disabled`,o.disabled),this.shouldBindRequired&&this.bindControlProperty(t,i,`required`,this.isRequired);let r=o.errors;if(i.errors!==r){i.errors=r;let a=this._convertErrors(r);t.setInputOnDirectives(`errors`,a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(t,e,o,i){if(e[o]===i)return;e[o]=i;let r=t.setInputOnDirectives(o,i);this.isNativeFormElement&&!r&&(o===`disabled`||o===`required`)&&this.renderer&&bo(this.renderer,t.nativeElement,o,i)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([o,i])=>new ve({context:i,kind:o,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,o=ut(()=>{let i=t();return i.length===0?null:i.reduce((r,a)=>(r[a.kind]=a,r),{})});this.parseErrorsValidator=()=>(e=Vi$1(o),e),$c(()=>{let i=o();i!==e&&(e=i,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Om)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}};var Jt=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var fi=(()=>{class n extends Jt{constructor(e){super(e)}static ɵfac=function(o){return new(o||n)(de$1($,2))};static ɵdir=ii({type:n,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(o,i){o&2&&am(`ng-untouched`,i.isUntouched)(`ng-touched`,i.isTouched)(`ng-pristine`,i.isPristine)(`ng-dirty`,i.isDirty)(`ng-valid`,i.isValid)(`ng-invalid`,i.isInvalid)(`ng-pending`,i.isPending)},standalone:!1,features:[$$1]})}return n})();var bi=(()=>{class n extends Jt{constructor(e){super(e)}static ɵfac=function(o){return new(o||n)(de$1(nt,10))};static ɵdir=ii({type:n,selectors:[[``,`formGroupName`,``],[``,`formArrayName`,``],[``,`ngModelGroup`,``],[``,`formGroup`,``],[``,`formArray`,``],[`form`,3,`ngNoForm`,``],[``,`ngForm`,``]],hostVars:16,hostBindings:function(o,i){o&2&&am(`ng-untouched`,i.isUntouched)(`ng-touched`,i.isTouched)(`ng-pristine`,i.isPristine)(`ng-dirty`,i.isDirty)(`ng-valid`,i.isValid)(`ng-invalid`,i.isInvalid)(`ng-pending`,i.isPending)(`ng-submitted`,i.isSubmitted)},standalone:!1,features:[$$1]})}return n})();var on=class extends Yt{constructor(t,e,o){super(In(e),En(o,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this._find(t)||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,o={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:o.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let o=this._find(t);o&&o._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,o={}){let i=this._find(t);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:o.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){Vi$1(()=>{ho(this,!0,t),Object.keys(t).forEach(o=>{po(this,!0,o),this.controls[o].setValue(t[o],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(o=>{let i=this._find(o);i&&i.patchValue(t[o],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((o,i)=>{o.reset(t?t[i]:null,re(w({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new ft(this))}getRawValue(){return this._reduceChildren({},(t,e,o)=>(t[o]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,o)=>o._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let o=this.controls[e];o&&t(o,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,o]of Object.entries(this.controls))if(this.contains(e)&&t(o))return!0;return!1}_reduceValue(){return this._reduceChildren({},(e,o,i)=>((o.enabled||this.disabled)&&(e[i]=o.value),e))}_reduceChildren(t,e){let o=t;return this._forEachChild((i,r)=>{o=e(o,i,r)}),o}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return An(this.controls,t)?this.controls[t]:null}};function rn(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}function sn(n){return typeof n==`object`&&n!==null&&Object.keys(n).length===2&&`value`in n&&`disabled`in n}var wn=class extends Yt{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,o){super(In(e),En(o,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),ee(e)&&(e.nonNullable||e.initialValueIsDefault)&&(sn(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){Vi$1(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(o=>o(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new ft(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){rn(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){rn(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){sn(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var No=n=>n instanceof wn;var xo=(()=>{class n extends nt{callSetDisabledState;get submitted(){return Vi$1(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=ut(()=>this._submittedReactive());_submittedReactive=G(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,o,i){super(),this.callSetDisabledState=i,this._setValidators(e),this._setAsyncValidators(o)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new b(1052,!1);Object.hasOwn(e,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Kt(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let o=this.form.get(e.path);if(!o)throw new b(-1055,!1);return e._setupWithForm(o,this.callSetDisabledState),o.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),o}getControl(e){return this.form.get(e.path)}removeControl(e){Qt(e.control||null,e,!1),Vo(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,o){this.form.get(e.path).setValue(o)}onReset(){this.resetForm()}resetForm(e=void 0,o={}){this.form.reset(e,o),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Ao(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new ye(this.control)),e?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(e=>{let o=e.control,i=this.form.get(e.path);o!==i&&(Qt(o||null,e),No(i)&&e._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let o=this.form.get(e.path);Do(o,e),o.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let o=this.form?.get(e.path);o&&Io(o,e)&&o.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){De(this.form,this),this._oldForm&&Kt(this._oldForm,this)}static ɵfac=function(o){return new(o||n)(de$1(Nt,10),de$1(te,10),de$1(xt,8))};static ɵdir=ii({type:n,features:[$$1,od]})}return n})();var Fo={provide:nt,useExisting:el(()=>To)};var To=(()=>{class n extends xo{form=null;ngSubmit=new zt$1;get control(){return this.form}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵdir=ii({type:n,selectors:[[``,`formGroup`,``]],hostBindings:function(o,i){o&1&&W_(`submit`,function(a){return i.onSubmit(a)})(`reset`,function(){return i.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[p3([Fo]),$$1]})}return n})();var Bo={provide:$,useExisting:el(()=>Oo)};var an=Promise.resolve();var Oo=(()=>{class n extends ${_changeDetectorRef;callSetDisabledState;control=new wn;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name=``;isDisabled;model;options;update=new zt$1;constructor(e,o,i,r,a,d,g,h){super(g,h,r),this._changeDetectorRef=a,this.callSetDisabledState=d,this._parent=e,this._setValidators(o),this._setAsyncValidators(i)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||`name`in e){if(this._registered&&(this._checkName(),this.formDirective)){let o=e.name.previousValue;this.formDirective.removeControl({name:o,path:this._getPath(o)})}this._setUpControl()}`isDisabled`in e&&this._updateDisabled(e),Ie(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}ɵngControlCreate(e){super.ngControlCreate(e)}ɵngControlUpdate(e){super.ngControlUpdate(e,!1)}get shouldBindRequired(){return!1}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Zt(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Zt(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){an.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let o=e.isDisabled.currentValue,i=o!==0&&eS(o);an.then(()=>{i&&!this.control.disabled?this.control.disable():!i&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Sn(e,this._parent):[e]}static ɵfac=function(o){return new(o||n)(de$1(nt,9),de$1(Nt,10),de$1(te,10),de$1(wt,10),de$1(Om,8),de$1(xt,8),de$1(Ae$1,8),de$1(mo$1,8))};static ɵdir=ii({type:n,selectors:[[``,`ngModel`,``,3,`formControlName`,``,3,`formControl`,``]],inputs:{name:`name`,isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`],options:[0,`ngModelOptions`,`options`]},outputs:{update:`ngModelChange`},exportAs:[`ngModel`],standalone:!1,features:[p3([Bo,Ee]),$$1,od,Hv(null)]})}return n})();var yi=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵdir=ii({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`ngNativeValidate`,``]],hostAttrs:[`novalidate`,``],standalone:!1})}return n})();var Po={provide:wt,useExisting:el(()=>ko),multi:!0};var ko=(()=>{class n extends dn{writeValue(e){let o=e??``;this.setProperty(`value`,o)}registerOnChange(e){this.onChange=o=>{e(o==``?null:parseFloat(o))}}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵdir=ii({type:n,selectors:[[`input`,`type`,`number`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`type`,`number`,`formControl`,``,3,`ngNoCva`,``],[`input`,`type`,`number`,`ngModel`,``,3,`ngNoCva`,``]],hostBindings:function(o,i){o&1&&W_(`input`,function(a){return i.onChange(a.target.value)})(`blur`,function(){return i.onTouched()})},standalone:!1,features:[p3([Po]),$$1]})}return n})();var Ae=new I(``);var Ro={provide:$,useExisting:el(()=>Lo)};var Lo=(()=>{class n extends ${_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new zt$1;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,o,i,r,a,d,g){super(g,d,i),this._ngModelWarningConfig=r,this.callSetDisabledState=a,this._setValidators(e),this._setAsyncValidators(o)}ngOnChanges(e){if(this._isControlChanged(e)){let o=e.form.previousValue;o&&(Qt(o,this,!1),this.removeParseErrorsValidator(o)),this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Zt(this.form,this,this.callSetDisabledState)),this.form.updateValueAndValidity({emitEvent:!1})}Ie(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&Qt(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return Object.hasOwn(e,`form`)}ɵngControlCreate(e){super.ngControlCreate(e)}ɵngControlUpdate(e){super.ngControlUpdate(e,!0)}static ɵfac=function(o){return new(o||n)(de$1(Nt,10),de$1(te,10),de$1(wt,10),de$1(Ae,8),de$1(xt,8),de$1(mo$1,8),de$1(Ae$1,8))};static ɵdir=ii({type:n,selectors:[[``,`formControl`,``]],inputs:{form:[0,`formControl`,`form`],isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`]},outputs:{update:`ngModelChange`},exportAs:[`ngForm`],standalone:!1,features:[p3([Ro,Ee]),$$1,od,Hv(null)]})}return n})();var jo={provide:$,useExisting:el(()=>Go)};var Go=(()=>{class n extends ${_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new zt$1;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,o,i,r,a,d,g){super(g,d,r),this._ngModelWarningConfig=a,this._parent=e,this._setValidators(o),this._setAsyncValidators(i)}_setupWithForm(e,o){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Zt(e,this,o))}ngOnChanges(e){this._added||this._setUpControl(),Ie(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return Sn(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}ɵngControlCreate(e){super.ngControlCreate(e)}ɵngControlUpdate(e){this.isCustomControlBased&&(this._added||this._setUpControl(),super.ngControlUpdate(e,!0))}static ɵfac=function(o){return new(o||n)(de$1(nt,13),de$1(Nt,10),de$1(te,10),de$1(wt,10),de$1(Ae,8),de$1(mo$1,8),de$1(Ae$1,8))};static ɵdir=ii({type:n,selectors:[[``,`formControlName`,``]],inputs:{name:[0,`formControlName`,`name`],isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`]},outputs:{update:`ngModelChange`},standalone:!1,features:[p3([jo,Ee]),$$1,od,Hv(null)]})}return n})();var Nn=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵmod=nc({type:n});static ɵinj=Zi({})}return n})();var vi=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:xt,useValue:e.callSetDisabledState??ne}]}}static ɵfac=function(o){return new(o||n)};static ɵmod=nc({type:n});static ɵinj=Zi({imports:[Nn]})}return n})();var Ci=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:Ae,useValue:e.warnOnNgModelWithFormControl??`always`},{provide:xt,useValue:e.callSetDisabledState??ne}]}}static ɵfac=function(o){return new(o||n)};static ɵmod=nc({type:n});static ɵinj=Zi({imports:[Nn]})}return n})();var Ft=class n{static zindex=1e3;static calculatedScrollbarWidth=null;static calculatedScrollbarHeight=null;static browser;static addClass(t,e){t&&e&&(t.classList?t.classList.add(e):t.className+=` `+e)}static addMultipleClasses(t,e){if(t&&e)if(t.classList){let o=e.trim().split(` `);for(let i=0;i<o.length;i++)t.classList.add(o[i])}else{let o=e.split(` `);for(let i=0;i<o.length;i++)t.className+=` `+o[i]}}static removeClass(t,e){t&&e&&(t.classList?t.classList.remove(e):t.className=t.className.replace(new RegExp(`(^|\\b)`+e.split(` `).join(`|`)+`(\\b|$)`,`gi`),` `))}static removeMultipleClasses(t,e){t&&e&&[e].flat().filter(Boolean).forEach(o=>o.split(` `).forEach(i=>this.removeClass(t,i)))}static hasClass(t,e){return t&&e?t.classList?t.classList.contains(e):new RegExp(`(^| )`+e+`( |$)`,`gi`).test(t.className):!1}static siblings(t){return Array.prototype.filter.call(t.parentNode.children,function(e){return e!==t})}static find(t,e){return Array.from(t.querySelectorAll(e))}static findSingle(t,e){return this.isElement(t)?t.querySelector(e):null}static index(t){let e=t.parentNode.childNodes,o=0;for(var i=0;i<e.length;i++){if(e[i]==t)return o;e[i].nodeType==1&&o++}return-1}static indexWithinGroup(t,e){let o=t.parentNode?t.parentNode.childNodes:[],i=0;for(var r=0;r<o.length;r++){if(o[r]==t)return i;o[r].attributes&&o[r].attributes[e]&&o[r].nodeType==1&&i++}return-1}static appendOverlay(t,e,o=`self`){o!==`self`&&t&&e&&this.appendChild(t,e)}static alignOverlay(t,e,o=`self`,i=!0){t&&e&&(i&&(t.style.minWidth=`${n.getOuterWidth(e)}px`),o===`self`?this.relativePosition(t,e):this.absolutePosition(t,e))}static relativePosition(t,e,o=!0){let i=z=>{if(z)return getComputedStyle(z).getPropertyValue(`position`)===`relative`?z:i(z.parentElement)},r=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),a=e.offsetHeight,d=e.getBoundingClientRect(),g=this.getWindowScrollTop(),h=this.getWindowScrollLeft(),y=this.getViewport(),_=i(t)?.getBoundingClientRect()||{top:-1*g,left:-1*h},V,R,ot=`top`;d.top+a+r.height>y.height?(V=d.top-_.top-r.height,ot=`bottom`,d.top+V<0&&(V=-1*d.top)):(V=a+d.top-_.top,ot=`top`);let Tt=d.left+r.width-y.width,oe=d.left-_.left;if(r.width>y.width?R=(d.left-_.left)*-1:Tt>0?R=oe-Tt:R=d.left-_.left,t.style.top=V+`px`,t.style.left=R+`px`,t.style.transformOrigin=ot,o){let z=Pf(/-anchor-gutter$/)?.value;t.style.marginTop=ot===`bottom`?`calc(${z??`2px`} * -1)`:z??``}}static absolutePosition(t,e,o=!0){let i=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),r=i.height,a=i.width,d=e.offsetHeight,g=e.offsetWidth,h=e.getBoundingClientRect(),y=this.getWindowScrollTop(),S=this.getWindowScrollLeft(),_=this.getViewport(),V,R;h.top+d+r>_.height?(V=h.top+y-r,t.style.transformOrigin=`bottom`,V<0&&(V=y)):(V=d+h.top+y,t.style.transformOrigin=`top`),h.left+a>_.width?R=Math.max(0,h.left+S+g-a):R=h.left+S,t.style.top=V+`px`,t.style.left=R+`px`,o&&(t.style.marginTop=origin===`bottom`?`calc(var(--p-anchor-gutter) * -1)`:`calc(var(--p-anchor-gutter))`)}static getParents(t,e=[]){return t.parentNode===null?e:this.getParents(t.parentNode,e.concat([t.parentNode]))}static getScrollableParents(t){let e=[];if(t){let o=this.getParents(t),i=/(auto|scroll)/,r=a=>{let d=window.getComputedStyle(a,null);return i.test(d.getPropertyValue(`overflow`))||i.test(d.getPropertyValue(`overflowX`))||i.test(d.getPropertyValue(`overflowY`))};for(let a of o){let d=a.nodeType===1&&a.dataset.scrollselectors;if(d){let g=d.split(`,`);for(let h of g){let y=this.findSingle(a,h);y&&r(y)&&e.push(y)}}a.nodeType!==9&&r(a)&&e.push(a)}}return e}static getHiddenElementOuterHeight(t){t.style.visibility=`hidden`,t.style.display=`block`;let e=t.offsetHeight;return t.style.display=`none`,t.style.visibility=`visible`,e}static getHiddenElementOuterWidth(t){t.style.visibility=`hidden`,t.style.display=`block`;let e=t.offsetWidth;return t.style.display=`none`,t.style.visibility=`visible`,e}static getHiddenElementDimensions(t){let e={};return t.style.visibility=`hidden`,t.style.display=`block`,e.width=t.offsetWidth,e.height=t.offsetHeight,t.style.display=`none`,t.style.visibility=`visible`,e}static scrollInView(t,e){let o=getComputedStyle(t).getPropertyValue(`borderTopWidth`),i=o?parseFloat(o):0,r=getComputedStyle(t).getPropertyValue(`paddingTop`),a=r?parseFloat(r):0,d=t.getBoundingClientRect(),h=e.getBoundingClientRect().top+document.body.scrollTop-(d.top+document.body.scrollTop)-i-a,y=t.scrollTop,S=t.clientHeight,_=this.getOuterHeight(e);h<0?t.scrollTop=y+h:h+_>S&&(t.scrollTop=y+h-S+_)}static fadeIn(t,e){t.style.opacity=0;let o=+/* @__PURE__ */ new Date,i=0,r=function(){i=+t.style.opacity.replace(`,`,`.`)+((/* @__PURE__ */ new Date()).getTime()-o)/e,t.style.opacity=i,o=+/* @__PURE__ */ new Date,+i<1&&(window.requestAnimationFrame?window.requestAnimationFrame(r):setTimeout(r,16))};r()}static fadeOut(t,e){var o=1,i=50,a=i/e;let d=setInterval(()=>{o=o-a,o<=0&&(o=0,clearInterval(d)),t.style.opacity=o},i)}static getWindowScrollTop(){let t=document.documentElement;return(window.pageYOffset||t.scrollTop)-(t.clientTop||0)}static getWindowScrollLeft(){let t=document.documentElement;return(window.pageXOffset||t.scrollLeft)-(t.clientLeft||0)}static matches(t,e){var o=Element.prototype;return(o.matches||o.webkitMatchesSelector||o.mozMatchesSelector||o.msMatchesSelector||function(r){return[].indexOf.call(document.querySelectorAll(r),this)!==-1}).call(t,e)}static getOuterWidth(t,e){let o=t.offsetWidth;if(e){let i=getComputedStyle(t);o+=parseFloat(i.marginLeft)+parseFloat(i.marginRight)}return o}static getHorizontalPadding(t){let e=getComputedStyle(t);return parseFloat(e.paddingLeft)+parseFloat(e.paddingRight)}static getHorizontalMargin(t){let e=getComputedStyle(t);return parseFloat(e.marginLeft)+parseFloat(e.marginRight)}static innerWidth(t){let e=t.offsetWidth,o=getComputedStyle(t);return e+=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),e}static width(t){let e=t.offsetWidth,o=getComputedStyle(t);return e-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),e}static getInnerHeight(t){let e=t.offsetHeight,o=getComputedStyle(t);return e+=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom),e}static getOuterHeight(t,e){let o=t.offsetHeight;if(e){let i=getComputedStyle(t);o+=parseFloat(i.marginTop)+parseFloat(i.marginBottom)}return o}static getHeight(t){let e=t.offsetHeight,o=getComputedStyle(t);return e-=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom)+parseFloat(o.borderTopWidth)+parseFloat(o.borderBottomWidth),e}static getWidth(t){let e=t.offsetWidth,o=getComputedStyle(t);return e-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight)+parseFloat(o.borderLeftWidth)+parseFloat(o.borderRightWidth),e}static getViewport(){let t=window,e=document,o=e.documentElement,i=e.getElementsByTagName(`body`)[0];return{width:t.innerWidth||o.clientWidth||i.clientWidth,height:t.innerHeight||o.clientHeight||i.clientHeight}}static getOffset(t){var e=t.getBoundingClientRect();return{top:e.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:e.left+(window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0)}}static replaceElementWith(t,e){let o=t.parentNode;if(!o)throw`Can't replace element`;return o.replaceChild(e,t)}static getUserAgent(){if(navigator&&this.isClient())return navigator.userAgent}static isIE(){var t=window.navigator.userAgent;if(t.indexOf(`MSIE `)>0)return!0;if(t.indexOf(`Trident/`)>0){t.indexOf(`rv:`);return!0}return t.indexOf(`Edge/`)>0}static isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream}static isAndroid(){return/(android)/i.test(navigator.userAgent)}static isTouchDevice(){return`ontouchstart`in window||navigator.maxTouchPoints>0}static appendChild(t,e){if(this.isElement(e))e.appendChild(t);else if(e&&e.el&&e.el.nativeElement)e.el.nativeElement.appendChild(t);else throw`Cannot append `+e+` to `+t}static removeChild(t,e){if(this.isElement(e))e.removeChild(t);else if(e.el&&e.el.nativeElement)e.el.nativeElement.removeChild(t);else throw`Cannot remove `+t+` from `+e}static removeElement(t){`remove`in Element.prototype?t.remove():t.parentNode?.removeChild(t)}static isElement(t){return typeof HTMLElement==`object`?t instanceof HTMLElement:t&&typeof t==`object`&&t!==null&&t.nodeType===1&&typeof t.nodeName==`string`}static calculateScrollbarWidth(t){if(t){let e=getComputedStyle(t);return t.offsetWidth-t.clientWidth-parseFloat(e.borderLeftWidth)-parseFloat(e.borderRightWidth)}else{if(this.calculatedScrollbarWidth!==null)return this.calculatedScrollbarWidth;let e=document.createElement(`div`);e.className=`p-scrollbar-measure`,document.body.appendChild(e);let o=e.offsetWidth-e.clientWidth;return document.body.removeChild(e),this.calculatedScrollbarWidth=o,o}}static calculateScrollbarHeight(){if(this.calculatedScrollbarHeight!==null)return this.calculatedScrollbarHeight;let t=document.createElement(`div`);t.className=`p-scrollbar-measure`,document.body.appendChild(t);let e=t.offsetHeight-t.clientHeight;return document.body.removeChild(t),this.calculatedScrollbarWidth=e,e}static invokeElementMethod(t,e,o){t[e].apply(t,o)}static clearSelection(){if(window.getSelection&&window.getSelection())window.getSelection()?.empty?window.getSelection()?.empty():window.getSelection()?.removeAllRanges&&(window.getSelection()?.rangeCount||0)>0&&(window.getSelection()?.getRangeAt(0)?.getClientRects()?.length||0)>0&&window.getSelection()?.removeAllRanges();else if(document.selection&&document.selection.empty)try{document.selection.empty()}catch{}}static getBrowser(){if(!this.browser){let t=this.resolveUserAgent();this.browser={},t.browser&&(this.browser[t.browser]=!0,this.browser.version=t.version),this.browser.chrome?this.browser.webkit=!0:this.browser.webkit&&(this.browser.safari=!0)}return this.browser}static resolveUserAgent(){let t=navigator.userAgent.toLowerCase(),e=/(chrome)[ \/]([\w.]+)/.exec(t)||/(webkit)[ \/]([\w.]+)/.exec(t)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(t)||/(msie) ([\w.]+)/.exec(t)||t.indexOf(`compatible`)<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(t)||[];return{browser:e[1]||``,version:e[2]||`0`}}static isInteger(t){return Number.isInteger?Number.isInteger(t):typeof t==`number`&&isFinite(t)&&Math.floor(t)===t}static isHidden(t){return!t||t.offsetParent===null}static isVisible(t){return t&&t.offsetParent!=null}static isExist(t){return t!==null&&typeof t<`u`&&t.nodeName&&t.parentNode}static focus(t,e){t&&document.activeElement!==t&&t.focus(e)}static getFocusableSelectorString(t=``){return`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t}`}static getFocusableElements(t,e=``){let o=this.find(t,this.getFocusableSelectorString(e)),i=[];for(let r of o){let a=getComputedStyle(r);this.isVisible(r)&&a.display!=`none`&&a.visibility!=`hidden`&&i.push(r)}return i}static getFocusableElement(t,e=``){let o=this.findSingle(t,this.getFocusableSelectorString(e));if(o){let i=getComputedStyle(o);if(this.isVisible(o)&&i.display!=`none`&&i.visibility!=`hidden`)return o}return null}static getFirstFocusableElement(t,e=``){let o=this.getFocusableElements(t,e);return o.length>0?o[0]:null}static getLastFocusableElement(t,e){let o=this.getFocusableElements(t,e);return o.length>0?o[o.length-1]:null}static getNextFocusableElement(t,e=!1){let o=n.getFocusableElements(t),i=0;if(o&&o.length>0){let r=o.indexOf(o[0].ownerDocument.activeElement);e?r==-1||r===0?i=o.length-1:i=r-1:r!=-1&&r!==o.length-1&&(i=r+1)}return o[i]}static generateZIndex(){return this.zindex=this.zindex||999,++this.zindex}static getSelection(){return window.getSelection?window.getSelection()?.toString():document.getSelection?document.getSelection()?.toString():document.selection?document.selection.createRange().text:null}static getTargetElement(t,e){if(!t)return null;switch(t){case`document`:return document;case`window`:return window;case`@next`:return e?.nextElementSibling;case`@prev`:return e?.previousElementSibling;case`@parent`:return e?.parentElement;case`@grandparent`:return e?.parentElement?.parentElement;default:let o=typeof t;if(o===`string`)return document.querySelector(t);if(o===`object`&&t.hasOwnProperty(`nativeElement`))return this.isExist(t.nativeElement)?t.nativeElement:void 0;let r=(a=>!!(a&&a.constructor&&a.call&&a.apply))(t)?t():t;return r&&r.nodeType===9||this.isExist(r)?r:null}}static isClient(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}static getAttribute(t,e){if(t){let o=t.getAttribute(e);return isNaN(o)?o===`true`||o===`false`?o===`true`:o:+o}}static calculateBodyScrollbarWidth(){return window.innerWidth-document.documentElement.offsetWidth}static blockBodyScroll(t=`p-overflow-hidden`){document.body.style.setProperty(`--scrollbar-width`,this.calculateBodyScrollbarWidth()+`px`),this.addClass(document.body,t)}static unblockBodyScroll(t=`p-overflow-hidden`){document.body.style.removeProperty(`--scrollbar-width`),this.removeClass(document.body,t)}static createElement(t,e={},...o){if(t){let i=document.createElement(t);return this.setAttributes(i,e),i.append(...o),i}}static setAttribute(t,e=``,o){this.isElement(t)&&o!==null&&o!==void 0&&t.setAttribute(e,o)}static setAttributes(t,e={}){if(this.isElement(t)){let o=(i,r)=>{let a=t?.$attrs?.[i]?[t?.$attrs?.[i]]:[];return[r].flat().reduce((d,g)=>{if(g!=null){let h=typeof g;if(h===`string`||h===`number`)d.push(g);else if(h===`object`){let y=Array.isArray(g)?o(i,g):Object.entries(g).map(([S,_])=>i===`style`&&(_||_===0)?`${S.replace(/([a-z])([A-Z])/g,`$1-$2`).toLowerCase()}:${_}`:_?S:void 0);d=y.length?d.concat(y.filter(S=>!!S)):d}}return d},a)};Object.entries(e).forEach(([i,r])=>{if(r!=null){let a=i.match(/^on(.+)/);a?t.addEventListener(a[1].toLowerCase(),r):i===`pBind`?this.setAttributes(t,r):(r=i===`class`?[...new Set(o(`class`,r))].join(` `).trim():i===`style`?o(`style`,r).join(`;`).trim():r,(t.$attrs=t.$attrs||{})&&(t.$attrs[i]=r),t.setAttribute(i,r))}})}}static isFocusableElement(t,e=``){return this.isElement(t)?t.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e}`):!1}};function Si(){jP({variableName:Ej(`scrollbar.width`).name})}function Vi(){AP({variableName:Ej(`scrollbar.width`).name})}var xn=class{element;listener;scrollableParents;constructor(t,e=()=>{}){this.element=t,this.listener=e}bindScrollListener(){this.scrollableParents=Ft.getScrollableParents(this.element);for(let t=0;t<this.scrollableParents.length;t++)this.scrollableParents[t].addEventListener(`scroll`,this.listener)}unbindScrollListener(){if(this.scrollableParents)for(let t=0;t<this.scrollableParents.length;t++)this.scrollableParents[t].removeEventListener(`scroll`,this.listener)}destroy(){this.unbindScrollListener(),this.element=null,this.listener=null,this.scrollableParents=null}};var Fn=(()=>{class n extends R{autofocus=!1;focused=!1;platformId=S(yp);document=S(Ge);host=S(ei);onAfterContentChecked(){this.autofocus===!1?this.host.nativeElement.removeAttribute(`autofocus`):this.host.nativeElement.setAttribute(`autofocus`,!0),this.focused||this.autoFocus()}onAfterViewChecked(){this.focused||this.autoFocus()}autoFocus(){P8(this.platformId)&&this.autofocus&&setTimeout(()=>{let e=Ft.getFocusableElements(this.host?.nativeElement);e.length===0&&this.host.nativeElement.focus(),e.length>0&&e[0].focus(),this.focused=!0})}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵdir=ii({type:n,selectors:[[``,`pAutoFocus`,``]],inputs:{autofocus:[0,`pAutoFocus`,`autofocus`]},features:[$$1]})}return n})();var Ho=`
    
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }


    /* For Optimus (directive)*/
    .p-overlay-badge {
        position: relative;
    }

    .p-overlay-badge > .p-badge {
        position: absolute;
        top: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
    }
`;var $o={root:({instance:n})=>{let t=typeof n.value==`function`?n.value():n.value,e=typeof n.size==`function`?n.size():n.size,o=typeof n.badgeSize==`function`?n.badgeSize():n.badgeSize,i=typeof n.severity==`function`?n.severity():n.severity;return[`p-badge p-component`,{"p-badge-circle":_e$1(t)&&String(t).length===1,"p-badge-dot":un$1(t),"p-badge-sm":e===`small`||o===`small`,"p-badge-lg":e===`large`||o===`large`,"p-badge-xl":e===`xlarge`||o===`xlarge`,"p-badge-info":i===`info`,"p-badge-success":i===`success`,"p-badge-warn":i===`warn`,"p-badge-danger":i===`danger`,"p-badge-secondary":i===`secondary`,"p-badge-contrast":i===`contrast`}]}};var Bn=(()=>{class n extends o2{name=`badge`;style=Ho;classes=$o;static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵprov=J$1({token:n,factory:n.ɵfac})}return n})();var On=new I(`BADGE_INSTANCE`);var Se=(()=>{class n extends R{componentName=`Badge`;$pcBadge=S(On,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Pt();badgeSize=Pt();size=Pt();severity=Pt();value=Pt();badgeDisabled=Pt(!1,{transform:eS});_componentStyle=S(Bn);get dataP(){return this.cn({circle:this.value()!=null&&String(this.value()).length===1,empty:this.value()==null,disabled:this.badgeDisabled(),[this.severity()]:this.severity(),[this.size()]:this.size()})}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵcmp=q({type:n,selectors:[[`p-badge`]],hostVars:5,hostBindings:function(o,i){o&2&&(k(`data-p`,i.dataP),Ug(i.cn(i.cx(`root`),i.styleClass())),cm(`display`,i.badgeDisabled()?`none`:null))},inputs:{styleClass:[1,`styleClass`],badgeSize:[1,`badgeSize`],size:[1,`size`],severity:[1,`severity`],value:[1,`value`],badgeDisabled:[1,`badgeDisabled`]},features:[p3([Bn,{provide:On,useExisting:n},{provide:de,useExisting:n}]),Uv([j]),$$1],decls:1,vars:1,template:function(o,i){o&1&&Z(0),o&2&&H(i.value())},dependencies:[Cj,At$1],encapsulation:2})}return n})();var kn=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵmod=nc({type:n});static ɵinj=Zi({imports:[Se,Cj,Cj]})}return n})();var Wo={root:`p-fluid`};var Rn=(()=>{class n extends o2{name=`fluid`;classes=Wo;static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵprov=J$1({token:n,factory:n.ɵfac})}return n})();var Ln=new I(`FLUID_INSTANCE`);var Ve=(()=>{class n extends R{componentName=`Fluid`;$pcFluid=S(Ln,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=S(Rn);static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵcmp=(function(){return q({type:n,selectors:[[`p-fluid`]],hostVars:2,hostBindings:function(i,r){i&2&&Ug(r.cx(`root`))},features:[p3([Rn,{provide:Ln,useExisting:n},{provide:de,useExisting:n}]),Uv([j]),$$1],ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,r){i&1&&(z(),T(0))},encapsulation:2})})()}return n})();var jn=(()=>{class n extends Bt{pathId;onInit(){this.pathId=`url(#`+xt$1()+`)`}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵcmp=q({type:n,selectors:[[``,`data-p-icon`,`spinner`]],features:[$$1],decls:5,vars:2,consts:[[`d`,`M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z`,`fill`,`currentColor`],[3,`id`],[`width`,`14`,`height`,`14`,`fill`,`white`]],template:function(o,i){o&1&&(C(),O(0,`g`),L(1,`path`,0),R$1(),O(2,`defs`)(3,`clipPath`,1),L(4,`rect`,2),R$1()()),o&2&&(k(`clip-path`,i.pathId),g(3),U_(`id`,i.pathId))},encapsulation:2,changeDetection:1})}return n})();var Gn=`
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\xA0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;var qo={root:({instance:n})=>[`p-button p-component`,{"p-button-icon-only":n.hasIcon&&!n.label&&!n.buttonProps?.label&&!n.badge,"p-button-vertical":(n.iconPos===`top`||n.iconPos===`bottom`)&&n.label,"p-button-loading":n.loading||n.buttonProps?.loading,"p-button-link":n.link||n.buttonProps?.link,[`p-button-${n.severity||n.buttonProps?.severity}`]:n.severity||n.buttonProps?.severity,"p-button-raised":n.raised||n.buttonProps?.raised,"p-button-rounded":n.rounded||n.buttonProps?.rounded,"p-button-text":n.text||n.variant===`text`||n.buttonProps?.text||n.buttonProps?.variant===`text`,"p-button-outlined":n.outlined||n.variant===`outlined`||n.buttonProps?.outlined||n.buttonProps?.variant===`outlined`,"p-button-sm":n.size===`small`||n.buttonProps?.size===`small`,"p-button-lg":n.size===`large`||n.buttonProps?.size===`large`,"p-button-plain":n.plain||n.buttonProps?.plain,"p-button-fluid":n.hasFluid}],loadingIcon:`p-button-loading-icon`,icon:({instance:n})=>[`p-button-icon`,{[`p-button-icon-${n.iconPos||n.buttonProps?.iconPos}`]:n.label||n.buttonProps?.label,"p-button-icon-left":(n.iconPos===`left`||n.buttonProps?.iconPos===`left`)&&n.label||n.buttonProps?.label,"p-button-icon-right":(n.iconPos===`right`||n.buttonProps?.iconPos===`right`)&&n.label||n.buttonProps?.label,"p-button-icon-top":(n.iconPos===`top`||n.buttonProps?.iconPos===`top`)&&n.label||n.buttonProps?.label,"p-button-icon-bottom":(n.iconPos===`bottom`||n.buttonProps?.iconPos===`bottom`)&&n.label||n.buttonProps?.label},n.icon,n.buttonProps?.icon],spinnerIcon:({instance:n})=>Object.entries(n.cx(`icon`)).filter(([,t])=>!!t).reduce((t,[e])=>t+` ${e}`,`p-button-loading-icon`),label:`p-button-label`};var bt=(()=>{class n extends o2{name=`button`;style=Gn;classes=qo;static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵprov=J$1({token:n,factory:n.ɵfac})}return n})();var Un=new I(`BUTTON_INSTANCE`);var Hn=new I(`BUTTON_DIRECTIVE_INSTANCE`);var $n=new I(`BUTTON_LABEL_INSTANCE`);var zn=new I(`BUTTON_ICON_INSTANCE`);var J={button:`p-button`,component:`p-component`,iconOnly:`p-button-icon-only`,disabled:`p-disabled`,loading:`p-button-loading`,labelOnly:`p-button-loading-label-only`};var Wn=(()=>{class n extends R{componentName=`ButtonLabel`;ptButtonLabel=Pt();pButtonLabelPT=Pt();pButtonLabelUnstyled=Pt();$pcButtonLabel=S($n,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});constructor(){super(),$c(()=>{let e=this.ptButtonLabel()||this.pButtonLabelPT();e&&this.directivePT.set(e)}),$c(()=>{this.pButtonLabelUnstyled()&&this.directiveUnstyled.set(this.pButtonLabelUnstyled())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=function(o){return new(o||n)};static ɵdir=ii({type:n,selectors:[[``,`pButtonLabel`,``]],hostVars:2,hostBindings:function(o,i){o&2&&am(`p-button-label`,!i.$unstyled()&&!0)},inputs:{ptButtonLabel:[1,`ptButtonLabel`],pButtonLabelPT:[1,`pButtonLabelPT`],pButtonLabelUnstyled:[1,`pButtonLabelUnstyled`]},features:[p3([bt,{provide:$n,useExisting:n},{provide:de,useExisting:n}]),Uv([j]),$$1]})}return n})();var qn=(()=>{class n extends R{componentName=`ButtonIcon`;ptButtonIcon=Pt();pButtonIconPT=Pt();pButtonUnstyled=Pt();$pcButtonIcon=S(zn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});constructor(){super(),$c(()=>{let e=this.ptButtonIcon()||this.pButtonIconPT();e&&this.directivePT.set(e)}),$c(()=>{this.pButtonUnstyled()&&this.directiveUnstyled.set(this.pButtonUnstyled())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=function(o){return new(o||n)};static ɵdir=ii({type:n,selectors:[[``,`pButtonIcon`,``]],hostVars:2,hostBindings:function(o,i){o&2&&am(`p-button-icon`,!i.$unstyled()&&!0)},inputs:{ptButtonIcon:[1,`ptButtonIcon`],pButtonIconPT:[1,`pButtonIconPT`],pButtonUnstyled:[1,`pButtonUnstyled`]},features:[p3([bt,{provide:zn,useExisting:n},{provide:de,useExisting:n}]),Uv([j]),$$1]})}return n})();var jr=(()=>{class n extends R{componentName=`Button`;$pcButtonDirective=S(Hn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});_componentStyle=S(bt);ptButtonDirective=Pt();pButtonPT=Pt();pButtonUnstyled=Pt();hostName=``;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}constructor(){super(),$c(()=>{let e=this.ptButtonDirective()||this.pButtonPT();e&&this.directivePT.set(e)}),$c(()=>{this.pButtonUnstyled()&&this.directiveUnstyled.set(this.pButtonUnstyled())}),$c(()=>{let e=this.$unstyled();this.initialized&&e&&this.setStyleClass()})}text=!1;plain=!1;raised=!1;size;outlined=!1;rounded=!1;iconPos=`left`;loadingIcon;fluid=Pt(void 0,{transform:eS});iconSignal=h9(qn);labelSignal=h9(Wn);isIconOnly=ut(()=>!!(!this.labelSignal()&&this.iconSignal()));_label;_icon;_loading=!1;_severity;_buttonProps;initialized;get htmlElement(){return this.el.nativeElement}_internalClasses=Object.values(J);pcFluid=S(Ve,{optional:!0,host:!0,skipSelf:!0});isTextButton=ut(()=>!!(!this.iconSignal()&&this.labelSignal()&&this.text));get label(){return this._label}set label(e){this._label=e,this.initialized&&(this.updateLabel(),this.updateIcon(),this.setStyleClass())}get icon(){return this._icon}set icon(e){this._icon=e,this.initialized&&(this.updateIcon(),this.setStyleClass())}get loading(){return this._loading}set loading(e){this._loading=e,this.initialized&&(this.updateIcon(),this.setStyleClass())}get buttonProps(){return this._buttonProps}set buttonProps(e){this._buttonProps=e,e&&typeof e==`object`&&Object.entries(e).forEach(([o,i])=>this[`_${o}`]!==i&&(this[`_${o}`]=i))}get severity(){return this._severity}set severity(e){this._severity=e,this.initialized&&this.setStyleClass()}spinnerIcon=`<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="p-icon-spin">
        <g clip-path="url(#clip0_417_21408)">
            <path
                d="M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z"
                fill="currentColor"
            />
        </g>
        <defs>
            <clipPath id="clip0_417_21408">
                <rect width="14" height="14" fill="white" />
            </clipPath>
        </defs>
    </svg>`;onAfterViewInit(){!this.$unstyled()&&Ox(this.htmlElement,this.getStyleClass().join(` `)),P8(this.platformId)&&(this.createIcon(),this.createLabel(),this.initialized=!0)}getStyleClass(){let e=[J.button,J.component];return this.icon&&!this.label&&un$1(this.htmlElement.textContent)&&e.push(J.iconOnly),this.loading&&(e.push(J.disabled,J.loading),!this.icon&&this.label&&e.push(J.labelOnly),this.icon&&!this.label&&!un$1(this.htmlElement.textContent)&&e.push(J.iconOnly)),this.text&&e.push(`p-button-text`),this.severity&&e.push(`p-button-${this.severity}`),this.plain&&e.push(`p-button-plain`),this.raised&&e.push(`p-button-raised`),this.size&&e.push(`p-button-${this.size}`),this.outlined&&e.push(`p-button-outlined`),this.rounded&&e.push(`p-button-rounded`),this.size===`small`&&e.push(`p-button-sm`),this.size===`large`&&e.push(`p-button-lg`),this.hasFluid&&e.push(`p-button-fluid`),this.$unstyled()?[]:e}get hasFluid(){return this.fluid()??!!this.pcFluid}setStyleClass(){let e=this.getStyleClass();this.removeExistingSeverityClass(),this.htmlElement.classList.remove(...this._internalClasses),this.htmlElement.classList.add(...e)}removeExistingSeverityClass(){let e=[`success`,`info`,`warn`,`danger`,`help`,`primary`,`secondary`,`contrast`],o=this.htmlElement.classList.value.split(` `).find(i=>e.some(r=>i===`p-button-${r}`));o&&this.htmlElement.classList.remove(o)}createLabel(){if(!$P(this.htmlElement,`[data-pc-section="buttonlabel"]`)&&this.label){let o=HP(`span`,{class:this.cx(`label`),"p-bind":this.ptm(`buttonlabel`),"aria-hidden":this.icon&&!this.label?`true`:null});o.appendChild(this.document.createTextNode(this.label)),this.htmlElement.appendChild(o)}}createIcon(){if(!$P(this.htmlElement,`[data-pc-section="buttonicon"]`)&&(this.icon||this.loading)){let o=this.label&&!this.$unstyled()?`p-button-icon-`+this.iconPos:null,i=!this.$unstyled()&&this.getIconClass(),r=HP(`span`,{class:this.cn(this.cx(`icon`),o,i),"aria-hidden":`true`,"p-bind":this.ptm(`buttonicon`)});!this.loadingIcon&&this.loading&&(r.innerHTML=this.spinnerIcon),this.htmlElement.insertBefore(r,this.htmlElement.firstChild)}}updateLabel(){let e=$P(this.htmlElement,`[data-pc-section="buttonlabel"]`);if(!this.label){e&&this.htmlElement.removeChild(e);return}e?e.textContent=this.label:this.createLabel()}updateIcon(){let e=$P(this.htmlElement,`[data-pc-section="buttonicon"]`),o=$P(this.htmlElement,`[data-pc-section="buttonlabel"]`);this.loading&&!this.loadingIcon&&e?e.innerHTML=this.spinnerIcon:e?.innerHTML&&(e.innerHTML=``),e&&!this.$unstyled()?this.iconPos?e.className=`p-button-icon `+(o?`p-button-icon-`+this.iconPos:``)+` `+this.getIconClass():e.className=`p-button-icon `+this.getIconClass():this.createIcon()}getIconClass(){return this.loading?`p-button-loading-icon `+(this.loadingIcon?this.loadingIcon:`p-icon`):this.icon||`p-hidden`}onDestroy(){this.initialized=!1}static ɵfac=function(o){return new(o||n)};static ɵdir=ii({type:n,selectors:[[``,`pButton`,``]],contentQueries:function(o,i,r){o&1&&J_(r,i.iconSignal,qn,5)(r,i.labelSignal,Wn,5),o&2&&Dg(2)},hostVars:4,hostBindings:function(o,i){o&2&&am(`p-button-icon-only`,!i.$unstyled()&&i.isIconOnly())(`p-button-text`,!i.$unstyled()&&i.isTextButton())},inputs:{ptButtonDirective:[1,`ptButtonDirective`],pButtonPT:[1,`pButtonPT`],pButtonUnstyled:[1,`pButtonUnstyled`],hostName:`hostName`,text:[2,`text`,`text`,eS],plain:[2,`plain`,`plain`,eS],raised:[2,`raised`,`raised`,eS],size:`size`,outlined:[2,`outlined`,`outlined`,eS],rounded:[2,`rounded`,`rounded`,eS],iconPos:`iconPos`,loadingIcon:`loadingIcon`,fluid:[1,`fluid`],label:`label`,icon:`icon`,loading:`loading`,buttonProps:`buttonProps`,severity:`severity`},features:[p3([bt,{provide:Hn,useExisting:n},{provide:de,useExisting:n}]),Uv([j]),$$1]})}return n})();var Yo=(()=>{class n extends R{componentName=`Button`;hostName=``;$pcButton=S(Un,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});_componentStyle=S(bt);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}type=`button`;badge;disabled;raised=!1;rounded=!1;text=!1;plain=!1;outlined=!1;link=!1;tabindex;size;variant;style;styleClass;badgeClass;badgeSeverity=`secondary`;ariaLabel;autofocus;iconPos=`left`;icon;label;loading=!1;loadingIcon;severity;buttonProps;fluid=Pt(void 0,{transform:eS});onClick=new zt$1;onFocus=new zt$1;onBlur=new zt$1;contentTemplate;loadingIconTemplate;iconTemplate;templates;pcFluid=S(Ve,{optional:!0,host:!0,skipSelf:!0});get hasFluid(){return this.fluid()??!!this.pcFluid}get hasIcon(){return this.icon||this.buttonProps?.icon||this.iconTemplate||this._iconTemplate||this.loadingIcon||this.loadingIconTemplate||this._loadingIconTemplate}_contentTemplate;_iconTemplate;_loadingIconTemplate;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`content`:this._contentTemplate=e.template;break;case`icon`:this._iconTemplate=e.template;break;case`loadingicon`:this._loadingIconTemplate=e.template;break;default:this._contentTemplate=e.template}})}get dataP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge,loading:this.loading,fluid:this.hasFluid,rounded:this.rounded,raised:this.raised,outlined:this.outlined||this.variant===`outlined`,text:this.text||this.variant===`text`,link:this.link,vertical:(this.iconPos===`top`||this.iconPos===`bottom`)&&this.label})}get dataIconP(){return this.cn({[this.iconPos]:this.iconPos,[this.size]:this.size})}get dataLabelP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge})}static ɵfac=(()=>{let e;return function(i){return(e||(e=B(n)))(i||n)}})();static ɵcmp=(function(){let e=[`content`],o=[`loadingicon`],i=[`icon`],r=[`*`],a=(l,f)=>({class:l,pt:f});function d(l,f){l&1&&H_(0)}function g$1(l,f){if(l&1&&q_(0,`span`,5),l&2){let s=h(3);Ug(s.cn(s.cx(`loadingIcon`),`pi-spin`,s.loadingIcon||s.buttonProps?.loadingIcon)),R_(`pBind`,s.ptm(`loadingIcon`)),k(`aria-hidden`,!0)}}function h$1(l,f){if(l&1&&(C(),q_(0,`svg`,6)),l&2){let s=h(3);Ug(s.cn(s.cx(`loadingIcon`),s.cx(`spinnerIcon`))),R_(`pBind`,s.ptm(`loadingIcon`))(`spin`,!0),k(`aria-hidden`,!0)}}function y(l,f){if(l&1&&(F(0,g$1,1,4,`span`,2),F(1,h$1,1,5,`svg`,4)),l&2){let s=h(2);E(s.loadingIcon||s.buttonProps?.loadingIcon?0:-1),g(),E(s.loadingIcon||s.buttonProps?.loadingIcon?-1:1)}}function S(l,f){}function _(l,f){l&1&&j_(0,S,0,0,`ng-template`)}function V(l,f){if(l&1&&j_(0,_,1,0,null,7),l&2){let s=h(2);R_(`ngTemplateOutlet`,s.loadingIconTemplate||s._loadingIconTemplate)(`ngTemplateOutletContext`,y3(2,a,s.cx(`loadingIcon`),s.ptm(`loadingIcon`)))}}function R(l,f){if(l&1&&(F(0,y,2,2),F(1,V,1,5)),l&2){let s=h();E(!s.loadingIconTemplate&&!s._loadingIconTemplate?0:-1),g(),E(s.loadingIconTemplate||s._loadingIconTemplate?1:-1)}}function ot(l,f){if(l&1&&q_(0,`span`,5),l&2){let s=h(2);Ug(s.cn(s.cx(`icon`),s.icon||s.buttonProps?.icon)),R_(`pBind`,s.ptm(`icon`)),k(`data-p`,s.dataIconP)}}function Tt(l,f){}function oe(l,f){l&1&&j_(0,Tt,0,0,`ng-template`)}function z$1(l,f){if(l&1&&j_(0,oe,1,0,null,7),l&2){let s=h(2);R_(`ngTemplateOutlet`,s.iconTemplate||s._iconTemplate)(`ngTemplateOutletContext`,y3(2,a,s.cx(`icon`),s.ptm(`icon`)))}}function Yn(l,f){if(l&1&&(F(0,ot,1,4,`span`,2),F(1,z$1,1,5)),l&2){let s=h();E((s.icon||s.buttonProps?.icon)&&!s.iconTemplate&&!s._iconTemplate?0:-1),g(),E(!s.icon&&(s.iconTemplate||s._iconTemplate)?1:-1)}}function Zn(l,f){if(l&1&&(Ql(0,`span`,5),Z(1),Ud()),l&2){let s=h();Ug(s.cx(`label`)),R_(`pBind`,s.ptm(`label`)),k(`aria-hidden`,(s.icon||s.buttonProps?.icon)&&!(s.label||s.buttonProps?.label))(`data-p`,s.dataLabelP),g(),H(s.label||s.buttonProps?.label)}}function Qn(l,f){if(l&1&&q_(0,`p-badge`,3),l&2){let s=h();R_(`value`,s.badge||s.buttonProps?.badge)(`severity`,s.badgeSeverity||s.buttonProps?.badgeSeverity)(`pt`,s.ptm(`pcBadge`))(`unstyled`,s.unstyled())}}return q({type:n,selectors:[[`p-button`]],contentQueries:function(f,s,tt){if(f&1&&K_(tt,e,5)(tt,o,5)(tt,i,5)(tt,kj,4),f&2){let A;Eg(A=bg())&&(s.contentTemplate=A.first),Eg(A=bg())&&(s.loadingIconTemplate=A.first),Eg(A=bg())&&(s.iconTemplate=A.first),Eg(A=bg())&&(s.templates=A)}},inputs:{hostName:`hostName`,type:`type`,badge:`badge`,disabled:[2,`disabled`,`disabled`,eS],raised:[2,`raised`,`raised`,eS],rounded:[2,`rounded`,`rounded`,eS],text:[2,`text`,`text`,eS],plain:[2,`plain`,`plain`,eS],outlined:[2,`outlined`,`outlined`,eS],link:[2,`link`,`link`,eS],tabindex:[2,`tabindex`,`tabindex`,tS],size:`size`,variant:`variant`,style:`style`,styleClass:`styleClass`,badgeClass:`badgeClass`,badgeSeverity:`badgeSeverity`,ariaLabel:`ariaLabel`,autofocus:[2,`autofocus`,`autofocus`,eS],iconPos:`iconPos`,icon:`icon`,label:`label`,loading:[2,`loading`,`loading`,eS],loadingIcon:`loadingIcon`,severity:`severity`,buttonProps:`buttonProps`,fluid:[1,`fluid`]},outputs:{onClick:`onClick`,onFocus:`onFocus`,onBlur:`onBlur`},features:[p3([bt,{provide:Un,useExisting:n},{provide:de,useExisting:n}]),Uv([j]),$$1],ngContentSelectors:r,decls:7,vars:17,consts:[[`pRipple`,``,3,`click`,`focus`,`blur`,`ngStyle`,`disabled`,`pAutoFocus`,`pBind`],[4,`ngTemplateOutlet`],[3,`class`,`pBind`],[3,`value`,`severity`,`pt`,`unstyled`],[`data-p-icon`,`spinner`,3,`class`,`pBind`,`spin`],[3,`pBind`],[`data-p-icon`,`spinner`,3,`pBind`,`spin`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(f,s){f&1&&(z(),Ql(0,`button`,0),W_(`click`,function(A){return s.onClick.emit(A)})(`focus`,function(A){return s.onFocus.emit(A)})(`blur`,function(A){return s.onBlur.emit(A)}),T(1),j_(2,d,1,0,`ng-container`,1),F(3,R,2,2),F(4,Yn,2,2),F(5,Zn,2,6,`span`,2),F(6,Qn,1,4,`p-badge`,3),Ud()),f&2&&(Ug(s.cn(s.cx(`root`),s.styleClass,s.buttonProps?.styleClass)),R_(`ngStyle`,s.style||s.buttonProps?.style)(`disabled`,s.disabled||s.loading||s.buttonProps?.disabled)(`pAutoFocus`,s.autofocus||s.buttonProps?.autofocus)(`pBind`,s.ptm(`root`)),k(`type`,s.type||s.buttonProps?.type)(`aria-label`,s.ariaLabel||s.buttonProps?.ariaLabel)(`tabindex`,s.tabindex||s.buttonProps?.tabindex)(`data-p`,s.dataP)(`data-p-disabled`,s.disabled||s.loading||s.buttonProps?.disabled)(`data-p-severity`,s.severity||s.buttonProps?.severity),g(2),R_(`ngTemplateOutlet`,s.contentTemplate||s._contentTemplate),g(),E(s.loading||s.buttonProps?.loading?3:-1),g(),E(s.loading||s.buttonProps?.loading?-1:4),g(),E(!s.contentTemplate&&!s._contentTemplate&&(s.label||s.buttonProps?.label)?5:-1),g(),E(!s.contentTemplate&&!s._contentTemplate&&(s.badge||s.buttonProps?.badge)?6:-1))},dependencies:[hf,NS,IS,Rt,Fn,jn,kn,Se,Cj,j],encapsulation:2})})()}return n})();var Gr=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵmod=nc({type:n});static ɵinj=Zi({imports:[hf,Yo,Cj,Cj]})}return n})();export{vi as C,yi as D,xn as E,un as S,wt as T,jn as _,Go as a,ko as b,Oo as c,Ve as d,Vi as f,fi as g,bi as h,Ft as i,Si as l,be as m,Ci as n,Gr as o,Yo as p,Fn as r,Lo as s,$ as t,To as u,jr as v,wn as w,on as x,kn as y};