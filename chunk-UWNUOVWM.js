import{t as F}from"./chunk-B5uBnU1-.js";import{C as vi,T as wt,c as Oo,g as fi}from"./chunk-CIiD2Beo.js";import{a as Rt,i as R,n as At,o as de$1,s as j}from"./chunk-gB6uPMjv.js";import{$t as Uv,A as Cj,Br as ny,Cr as kj,Di as y3,Fi as zg,Gr as p3,Gt as T,Hn as d3,I as E,Ii as zt,It as R_,Jn as eS,Kt as T3,Lr as nc,Mt as Qh,Ni as z,Nt as Ql,Ot as Pt,Pt as R$1,Q as I,Qn as f3,Qt as Ug,Rn as bg,Rr as ni,Sn as Zr,V as F$1,Vr as o2,X as H_,Xr as q_,Zn as el,Zt as Ud,_n as Z,b as B,bt as Nx,c as $,ci as tk,cn as X2,ct as K_,ei as re$1,gi as w,gn as Yh,gr as j_,in as W_,ir as h,ji as yn,k as Cg,kr as ly,lr as hf,lt as Kr,nn as W,nt as J,oi as tS,q as H,qr as q,sn as X,tr as g,ut as L,vr as k,vt as NS,xn as Zi,xt as O,y as Ar,z as Eg,zt as S}from"./main-46SGW6YW.js";var ie=`
    
    .p-togglebutton {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        color: dt('togglebutton.color');
        background: dt('togglebutton.background');
        border: 1px solid dt('togglebutton.border.color');
        padding: dt('togglebutton.padding');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
        border-radius: dt('togglebutton.border.radius');
        outline-color: transparent;
        font-weight: dt('togglebutton.font.weight');
    }

    .p-togglebutton-content {
        display: inline-flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        gap: dt('togglebutton.gap');
        padding: dt('togglebutton.content.padding');
        background: transparent;
        border-radius: dt('togglebutton.content.border.radius');
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover {
        background: dt('togglebutton.hover.background');
        color: dt('togglebutton.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked {
        background: dt('togglebutton.checked.background');
        border-color: dt('togglebutton.checked.border.color');
        color: dt('togglebutton.checked.color');
    }

    .p-togglebutton-checked .p-togglebutton-content {
        background: dt('togglebutton.content.checked.background');
        box-shadow: dt('togglebutton.content.checked.shadow');
    }

    .p-togglebutton:focus-visible {
        box-shadow: dt('togglebutton.focus.ring.shadow');
        outline: dt('togglebutton.focus.ring.width') dt('togglebutton.focus.ring.style') dt('togglebutton.focus.ring.color');
        outline-offset: dt('togglebutton.focus.ring.offset');
    }

    .p-togglebutton.p-invalid {
        border-color: dt('togglebutton.invalid.border.color');
    }

    .p-togglebutton:disabled {
        opacity: 1;
        cursor: default;
        background: dt('togglebutton.disabled.background');
        border-color: dt('togglebutton.disabled.border.color');
        color: dt('togglebutton.disabled.color');
    }

    .p-togglebutton-label,
    .p-togglebutton-icon {
        position: relative;
        transition: none;
    }

    .p-togglebutton-icon {
        color: dt('togglebutton.icon.color');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover .p-togglebutton-icon {
        color: dt('togglebutton.icon.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked .p-togglebutton-icon {
        color: dt('togglebutton.icon.checked.color');
    }

    .p-togglebutton:disabled .p-togglebutton-icon {
        color: dt('togglebutton.icon.disabled.color');
    }

    .p-togglebutton-sm {
        padding: dt('togglebutton.sm.padding');
        font-size: dt('togglebutton.sm.font.size');
    }

    .p-togglebutton-sm .p-togglebutton-content {
        padding: dt('togglebutton.content.sm.padding');
    }

    .p-togglebutton-lg {
        padding: dt('togglebutton.lg.padding');
        font-size: dt('togglebutton.lg.font.size');
    }

    .p-togglebutton-lg .p-togglebutton-content {
        padding: dt('togglebutton.content.lg.padding');
    }

    .p-togglebutton-fluid {
        width: 100%;
    }


    /* For Optimus (iconPos) */
    .p-togglebutton-icon-right {
        order: 1;
    }

    .p-togglebutton.ng-invalid.ng-dirty {
        border-color: dt('togglebutton.invalid.border.color');
    }
`;var ae={root:({instance:e})=>[`p-togglebutton p-component`,{"p-togglebutton-checked":e.checked,"p-invalid":e.invalid(),"p-disabled":e.$disabled(),"p-togglebutton-sm p-inputfield-sm":e.size===`small`,"p-togglebutton-lg p-inputfield-lg":e.size===`large`,"p-togglebutton-fluid":e.fluid()}],content:`p-togglebutton-content`,icon:`p-togglebutton-icon`,iconLeft:`p-togglebutton-icon-left`,iconRight:`p-togglebutton-icon-right`,label:`p-togglebutton-label`};var Vt=(()=>{class e extends o2{name=`togglebutton`;style=ie;classes=ae;static ɵfac=(()=>{let t;return function(i){return(t||(t=B(e)))(i||e)}})();static ɵprov=J({token:e,factory:e.ɵfac})}return e})();var $t=new I(`TOGGLEBUTTON_INSTANCE`);var le={provide:wt,useExisting:el(()=>bt),multi:!0};var bt=(()=>{class e extends F{componentName=`ToggleButton`;$pcToggleButton=S($t,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}onKeyDown(t){switch(t.code){case`Enter`:this.toggle(t),t.preventDefault();break;case`Space`:this.toggle(t),t.preventDefault()}}toggle(t){!this.$disabled()&&!(this.allowEmpty===!1&&this.checked)&&(this.checked=!this.checked,this.writeModelValue(this.checked),this.onModelChange(this.checked),this.onModelTouched(),this.onChange.emit({originalEvent:t,checked:this.checked}),this.cd.markForCheck())}onLabel=`Yes`;offLabel=`No`;onIcon;offIcon;ariaLabel;ariaLabelledBy;styleClass;inputId;tabindex=0;iconPos=`left`;autofocus;size;allowEmpty;fluid=Pt(void 0,{transform:eS});onChange=new zt;iconTemplate;contentTemplate;templates;checked=!1;onInit(){(this.checked===null||this.checked===void 0)&&(this.checked=!1)}_componentStyle=S(Vt);onBlur(){this.onModelTouched()}get hasOnLabel(){return this.onLabel&&this.onLabel.length>0}get hasOffLabel(){return this.offLabel&&this.offLabel.length>0}get active(){return this.checked===!0}_iconTemplate;_contentTemplate;onAfterContentInit(){this.templates.forEach(t=>{switch(t.getType()){case`icon`:this._iconTemplate=t.template;break;case`content`:this._contentTemplate=t.template;break;default:this._contentTemplate=t.template}})}writeControlValue(t,n){this.checked=t,n(t),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.active,invalid:this.invalid(),[this.size]:this.size})}static ɵfac=(()=>{let t;return function(i){return(t||(t=B(e)))(i||e)}})();static ɵcmp=(function(){let t=[`icon`],n=[`content`],i=a=>({$implicit:a});function r(a,l){a&1&&H_(0)}function u(a,l){if(a&1&&q_(0,`span`,0),a&2){let o=h(3);Ug(o.cn(o.cx(`icon`),o.checked?o.onIcon:o.offIcon,o.iconPos===`left`?o.cx(`iconLeft`):o.cx(`iconRight`))),R_(`pBind`,o.ptm(`icon`))}}function T(a,l){if(a&1&&F$1(0,u,1,3,`span`,2),a&2){let o=h(2);E(o.onIcon||o.offIcon?0:-1)}}function R(a,l){a&1&&H_(0)}function dt(a,l){if(a&1&&j_(0,R,1,0,`ng-container`,1),a&2){let o=h(2);R_(`ngTemplateOutlet`,o.iconTemplate||o._iconTemplate)(`ngTemplateOutletContext`,f3(2,i,o.checked))}}function s(a,l){if(a&1&&(F$1(0,T,1,1)(1,dt,1,4,`ng-container`),Ql(2,`span`,0),Z(3),Ud()),a&2){let o=h();E(o.iconTemplate?1:0),g(2),Ug(o.cx(`label`)),R_(`pBind`,o.ptm(`label`)),g(),H(o.checked?o.hasOnLabel?o.onLabel:`\xA0`:o.hasOffLabel?o.offLabel:`\xA0`)}}return q({type:e,selectors:[[`p-toggleButton`],[`p-togglebutton`],[`p-toggle-button`]],contentQueries:function(l,o,p){if(l&1&&K_(p,t,4)(p,n,4)(p,kj,4),l&2){let d;Eg(d=bg())&&(o.iconTemplate=d.first),Eg(d=bg())&&(o.contentTemplate=d.first),Eg(d=bg())&&(o.templates=d)}},hostVars:11,hostBindings:function(l,o){l&1&&W_(`keydown`,function(d){return o.onKeyDown(d)})(`click`,function(d){return o.toggle(d)}),l&2&&(k(`aria-labelledby`,o.ariaLabelledBy)(`aria-label`,o.ariaLabel)(`aria-pressed`,o.checked?`true`:`false`)(`role`,`button`)(`tabindex`,o.tabindex!==void 0?o.tabindex:o.$disabled()?-1:0)(`data-pc-name`,`togglebutton`)(`data-p-checked`,o.active)(`data-p-disabled`,o.$disabled())(`data-p`,o.dataP),Ug(o.cn(o.cx(`root`),o.styleClass)))},inputs:{onLabel:`onLabel`,offLabel:`offLabel`,onIcon:`onIcon`,offIcon:`offIcon`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,styleClass:`styleClass`,inputId:`inputId`,tabindex:[2,`tabindex`,`tabindex`,tS],iconPos:`iconPos`,autofocus:[2,`autofocus`,`autofocus`,eS],size:`size`,allowEmpty:`allowEmpty`,fluid:[1,`fluid`]},outputs:{onChange:`onChange`},features:[p3([le,Vt,{provide:$t,useExisting:e},{provide:de$1,useExisting:e}]),Uv([Rt,j]),$],decls:3,vars:9,consts:[[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`class`,`pBind`]],template:function(l,o){l&1&&(Ql(0,`span`,0),j_(1,r,1,0,`ng-container`,1),F$1(2,s,4,5),Ud()),l&2&&(Ug(o.cx(`content`)),R_(`pBind`,o.ptm(`content`)),k(`data-p`,o.dataP),g(),R_(`ngTemplateOutlet`,o.contentTemplate||o._contentTemplate)(`ngTemplateOutletContext`,f3(7,i,o.checked)),g(),E(o.contentTemplate?-1:2))},dependencies:[hf,NS,Cj,At,j],encapsulation:2})})()}return e})();var re=`
    
    .p-selectbutton {
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        outline-color: transparent;
        border-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton {
        border-radius: 0;
        border-width: 1px 1px 1px 0;
    }

    .p-selectbutton .p-togglebutton:focus-visible {
        position: relative;
        z-index: 1;
    }

    .p-selectbutton .p-togglebutton:first-child {
        border-inline-start-width: 1px;
        border-start-start-radius: dt('selectbutton.border.radius');
        border-end-start-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton:last-child {
        border-start-end-radius: dt('selectbutton.border.radius');
        border-end-end-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton.p-invalid {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }

    .p-selectbutton-fluid {
        width: 100%;
    }
    
    .p-selectbutton-fluid .p-togglebutton {
        flex: 1 1 0;
    }


    /* For Optimus */
    .p-selectbutton.ng-invalid.ng-dirty {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }
`;var se={root:({instance:e})=>[`p-selectbutton p-component`,{"p-invalid":e.invalid(),"p-selectbutton-fluid":e.fluid()}]};var Ut=(()=>{class e extends o2{name=`selectbutton`;style=re;classes=se;static ɵfac=(()=>{let t;return function(i){return(t||(t=B(e)))(i||e)}})();static ɵprov=J({token:e,factory:e.ɵfac})}return e})();var qt=new I(`SELECTBUTTON_INSTANCE`);var de={provide:wt,useExisting:el(()=>Gt),multi:!0};var Gt=(()=>{class e extends F{componentName=`SelectButton`;options;optionLabel;optionValue;optionDisabled;get unselectable(){return this._unselectable}_unselectable=!1;set unselectable(t){this._unselectable=t,this.allowEmpty=!t}tabindex=0;multiple;allowEmpty=!0;styleClass;ariaLabelledBy;dataKey;autofocus;size=Pt();fluid=Pt(void 0,{transform:eS});onOptionClick=new zt;onChange=new zt;itemTemplate;_itemTemplate;get equalityKey(){return this.optionValue?null:this.dataKey}value;focusedIndex=0;_componentStyle=S(Ut);$pcSelectButton=S(qt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}getAllowEmpty(){return this.multiple?this.allowEmpty||this.value?.length!==1:this.allowEmpty}getOptionLabel(t){return this.optionLabel?yn(t,this.optionLabel):t.label!=null?t.label:t}getOptionValue(t){return this.optionValue?yn(t,this.optionValue):this.optionLabel||t.value===void 0?t:t.value}isOptionDisabled(t){return this.optionDisabled?yn(t,this.optionDisabled):t.disabled!==void 0?t.disabled:!1}onOptionSelect(t,n,i){if(this.$disabled()||this.isOptionDisabled(n))return;let r=this.isSelected(n);if(r&&this.unselectable)return;let u=this.getOptionValue(n),T;if(this.multiple)r?T=this.value.filter(R=>!Ar(R,u,this.equalityKey||void 0)):T=this.value?[...this.value,u]:[u];else{if(r&&!this.allowEmpty)return;T=r?null:u}this.focusedIndex=i,this.value=T,this.writeModelValue(this.value),this.onModelChange(this.value),this.onChange.emit({originalEvent:t,value:this.value}),this.onOptionClick.emit({originalEvent:t,option:n,index:i})}changeTabIndexes(t,n){let i,r;for(let u=0;u<=this.el.nativeElement.children.length-1;u++)this.el.nativeElement.children[u].getAttribute(`tabindex`)===`0`&&(i={elem:this.el.nativeElement.children[u],index:u});n===`prev`?i.index===0?r=this.el.nativeElement.children.length-1:r=i.index-1:i.index===this.el.nativeElement.children.length-1?r=0:r=i.index+1,this.focusedIndex=r,this.el.nativeElement.children[r].focus()}onFocus(t,n){this.focusedIndex=n}onBlur(){this.onModelTouched()}removeOption(t){this.value=this.value.filter(n=>!Ar(n,this.getOptionValue(t),this.dataKey))}isSelected(t){let n=!1,i=this.getOptionValue(t);if(this.multiple){if(this.value&&Array.isArray(this.value)){for(let r of this.value)if(Ar(r,i,this.dataKey)){n=!0;break}}}else n=Ar(this.getOptionValue(t),this.value,this.equalityKey||void 0);return n}templates;onAfterContentInit(){this.templates.forEach(t=>{t.getType()===`item`&&(this._itemTemplate=t.template)})}writeControlValue(t,n){this.value=t,n(this.value),this.cd.markForCheck()}get dataP(){return this.cn({invalid:this.invalid()})}static ɵfac=(()=>{let t;return function(i){return(t||(t=B(e)))(i||e)}})();static ɵcmp=(function(){let t=[`item`],n=()=>({standalone:!0}),i=(s,a)=>({$implicit:s,index:a});function r(s,a){return this.getOptionLabel(a)}function u(s,a){s&1&&H_(0)}function T(s,a){if(s&1&&j_(0,u,1,0,`ng-container`,3),s&2){let l=h(2),o=l.$implicit,p=l.$index,d=h();R_(`ngTemplateOutlet`,d.itemTemplate||d._itemTemplate)(`ngTemplateOutletContext`,y3(2,i,o,p))}}function R(s,a){s&1&&j_(0,T,1,5,`ng-template`,null,0,T3)}function dt(s,a){if(s&1){let l=Cg();Ql(0,`p-togglebutton`,2),Qh(),W_(`onChange`,function(p){let d=ny(l),Wt=d.$implicit,te=d.$index,ee=h();return ly(ee.onOptionSelect(p,Wt,te))}),F$1(1,R,2,0),Ud()}if(s&2){let l=a.$implicit,o=h();R_(`autofocus`,o.autofocus)(`styleClass`,o.styleClass)(`ngModel`,o.isSelected(l))(`ngModelOptions`,d3(13,n))(`onLabel`,o.getOptionLabel(l))(`offLabel`,o.getOptionLabel(l))(`disabled`,o.$disabled()||o.isOptionDisabled(l))(`allowEmpty`,o.getAllowEmpty())(`size`,o.size())(`fluid`,o.fluid())(`pt`,o.ptm(`pcToggleButton`))(`unstyled`,o.unstyled()),Yh(),g(),E(o.itemTemplate||o._itemTemplate?1:-1)}}return q({type:e,selectors:[[`p-selectButton`],[`p-selectbutton`],[`p-select-button`]],contentQueries:function(a,l,o){if(a&1&&K_(o,t,4)(o,kj,4),a&2){let p;Eg(p=bg())&&(l.itemTemplate=p.first),Eg(p=bg())&&(l.templates=p)}},hostVars:5,hostBindings:function(a,l){a&2&&(k(`role`,`group`)(`aria-labelledby`,l.ariaLabelledBy)(`data-p`,l.dataP),Ug(l.cx(`root`)))},inputs:{options:`options`,optionLabel:`optionLabel`,optionValue:`optionValue`,optionDisabled:`optionDisabled`,unselectable:[2,`unselectable`,`unselectable`,eS],tabindex:[2,`tabindex`,`tabindex`,tS],multiple:[2,`multiple`,`multiple`,eS],allowEmpty:[2,`allowEmpty`,`allowEmpty`,eS],styleClass:`styleClass`,ariaLabelledBy:`ariaLabelledBy`,dataKey:`dataKey`,autofocus:[2,`autofocus`,`autofocus`,eS],size:[1,`size`],fluid:[1,`fluid`]},outputs:{onOptionClick:`onOptionClick`,onChange:`onChange`},features:[p3([de,Ut,{provide:qt,useExisting:e},{provide:de$1,useExisting:e}]),Uv([j]),$],decls:2,vars:0,consts:[[`content`,``],[3,`autofocus`,`styleClass`,`ngModel`,`ngModelOptions`,`onLabel`,`offLabel`,`disabled`,`allowEmpty`,`size`,`fluid`,`pt`,`unstyled`],[3,`onChange`,`autofocus`,`styleClass`,`ngModel`,`ngModelOptions`,`onLabel`,`offLabel`,`disabled`,`allowEmpty`,`size`,`fluid`,`pt`,`unstyled`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(a,l){a&1&&W(0,dt,2,14,`p-togglebutton`,1,r,!0),a&2&&X(l.options)},dependencies:[bt,vi,fi,Oo,hf,NS,Cj,At],encapsulation:2})})()}return e})();var io=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=nc({type:e});static ɵinj=Zi({imports:[Gt,Cj,Cj]})}return e})();var Qt=`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`;var ue={root:{position:`relative`}};var pe={root:({instance:e})=>[`p-skeleton p-component`,{"p-skeleton-circle":e.shape===`circle`,"p-skeleton-animation-none":e.animation===`none`}]};var Jt=(()=>{class e extends o2{name=`skeleton`;style=Qt;classes=pe;inlineStyles=ue;static ɵfac=(()=>{let t;return function(i){return(t||(t=B(e)))(i||e)}})();static ɵprov=J({token:e,factory:e.ɵfac})}return e})();var Xt=new I(`SKELETON_INSTANCE`);var ce=(()=>{class e extends R{componentName=`Skeleton`;$pcSkeleton=S(Xt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;shape=`rectangle`;animation=`wave`;borderRadius;size;width=`100%`;height=`1rem`;_componentStyle=S(Jt);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,n;return this.$unstyled()||(this.size?n=re$1(w({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):n=re$1(w({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),n}get dataP(){return this.cn({[this.shape]:this.shape})}static ɵfac=(()=>{let t;return function(i){return(t||(t=B(e)))(i||e)}})();static ɵcmp=q({type:e,selectors:[[`p-skeleton`]],hostVars:6,hostBindings:function(n,i){n&2&&(k(`aria-hidden`,!0)(`data-p`,i.dataP),zg(i.containerStyle),Ug(i.cn(i.cx(`root`),i.styleClass)))},inputs:{styleClass:`styleClass`,shape:`shape`,animation:`animation`,borderRadius:`borderRadius`,size:`size`,width:`width`,height:`height`},features:[p3([Jt,{provide:Xt,useExisting:e},{provide:de$1,useExisting:e}]),Uv([j]),$],decls:0,vars:0,template:function(n,i){},dependencies:[Cj],encapsulation:2})}return e})();var _o=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=nc({type:e});static ɵinj=Zi({imports:[ce,Cj,Cj]})}return e})();var Yt=class e{http=S(Nx);regras$=this.http.get(`/api/loterias`).pipe(Kr(()=>Zr([])),tk(1));listarRegras(){return this.regras$}gerarJogos(f,t,n){let i=new ni().set(`jogos`,t);return n!==void 0&&(i=i.set(`dezenas`,n)),this.http.get(`/api/loterias/${f}/jogos`,{params:i})}consultarProbabilidades(f,t){let n=new ni().set(`dezenas`,t);return this.http.get(`/api/loterias/${f}/probabilidades`,{params:n})}gerarJogoAntiRateio(f,t){let n=new ni;return t!==void 0&&(n=n.set(`dezenas`,t)),this.http.get(`/api/loterias/${f}/jogos-anti-rateio`,{params:n})}consultarValorEsperado(f,t){let n=new ni().set(`dezenas`,t);return this.http.get(`/api/loterias/${f}/valor-esperado`,{params:n}).pipe(Kr(i=>i.status===404?Zr(null):X2(()=>i)))}static ɵfac=function(t){return new(t||e)};static ɵprov=J({token:e,factory:e.ɵfac,providedIn:`root`})};var ge=[`*`];var Zt=class e{titulo=Pt.required();frase=Pt.required();static ɵfac=function(t){return new(t||e)};static ɵcmp=q({type:e,selectors:[[`app-estado-vazio`]],inputs:{titulo:[1,`titulo`],frase:[1,`frase`]},ngContentSelectors:ge,decls:10,vars:2,consts:[[1,`vazio`],[`aria-hidden`,`true`,1,`vazio__bolas`],[1,`vazio__bola`],[1,`vazio__titulo`],[1,`vazio__frase`]],template:function(t,n){t&1&&(z(),O(0,`div`,0)(1,`div`,1),L(2,`span`,2)(3,`span`,2)(4,`span`,2),R$1(),O(5,`p`,3),Z(6),R$1(),O(7,`p`,4),Z(8),R$1(),T(9),R$1()),t&2&&(g(6),H(n.titulo()),g(2),H(n.frase()))},styles:[`.vazio[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;text-align:center;gap:16px;padding:40px 24px;border-radius:20px;border:1.5px dashed var(--%NS%jogattina-linha);background:radial-gradient(400px 200px at 50% 0%,var(--%NS%jogattina-ambiente-1),transparent 70%)}.vazio__bolas[_ngcontent-%COMP%]{display:flex;gap:8px;perspective:400px}.vazio__bola[_ngcontent-%COMP%]{width:40px;height:40px;border-radius:50%;border:2px dashed var(--%NS%jogattina-linha)}.vazio__titulo[_ngcontent-%COMP%]{margin:0;font-family:var(--%NS%jogattina-fonte-display);font-weight:700;font-size:20px;text-wrap:balance}.vazio__frase[_ngcontent-%COMP%]{margin:0;max-width:420px;color:var(--%NS%jogattina-texto-2)}@media(prefers-reduced-motion:no-preference){.vazio__bola[_ngcontent-%COMP%]{animation:flutuar 4s ease-in-out infinite}.vazio__bola[_ngcontent-%COMP%]:nth-child(2){animation-delay:-1.3s}.vazio__bola[_ngcontent-%COMP%]:nth-child(3){animation-delay:-2.6s}@keyframes flutuar{0%,to{transform:translateZ(0) rotate(0)}50%{transform:translate3d(0,-12px,20px) rotate(6deg)}}}`]})};export{ce as a,_o as i,Yt as n,io as o,Zt as r,Gt as t};