import{t as F}from"./chunk-B5uBnU1-.js";import{T as wt,r as Fn}from"./chunk-CIiD2Beo.js";import{n as At,o as de$1,s as j}from"./chunk-gB6uPMjv.js";import{$t as Uv,A as Cj,Cr as kj,Fi as zg,Gr as p3,I as E,Ii as zt,It as R_,Jn as eS,Lr as nc,Nt as Ql,Ot as Pt,Q as I,Qn as f3,Qt as Ug,Rn as bg,V as F$1,Vr as o2,X as H_,Zn as el,Zt as Ud,b as B,c as $,ct as K_,gr as j_,in as W_,ir as h,jt as Q_,lr as hf,nt as J,oi as tS,qr as q,tr as g,vr as k,vt as NS,xn as Zi,z as Eg,zt as S}from"./main-46SGW6YW.js";var le=`
    
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }


    p-toggleswitch.ng-invalid.ng-dirty > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`;var ae={root:{position:`relative`}};var de={root:({instance:t})=>[`p-toggleswitch p-component`,{"p-toggleswitch p-component":!0,"p-toggleswitch-checked":t.checked(),"p-disabled":t.$disabled(),"p-invalid":t.invalid()}],input:`p-toggleswitch-input`,slider:`p-toggleswitch-slider`,handle:`p-toggleswitch-handle`};var ee=(()=>{class t extends o2{name=`toggleswitch`;style=le;classes=de;inlineStyles=ae;static ɵfac=(()=>{let i;return function(s){return(i||(i=B(t)))(s||t)}})();static ɵprov=J({token:t,factory:t.ɵfac})}return t})();var te=new I(`TOGGLESWITCH_INSTANCE`);var se={provide:wt,useExisting:el(()=>ie),multi:!0};var ie=(()=>{class t extends F{componentName=`ToggleSwitch`;$pcToggleSwitch=S(te,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;tabindex;inputId;readonly;trueValue=!0;falseValue=!1;ariaLabel;size=Pt();ariaLabelledBy;autofocus;onChange=new zt;input;handleTemplate;_handleTemplate;focused=!1;_componentStyle=S(ee);templates;onHostClick(i){this.onClick(i)}onAfterContentInit(){this.templates.forEach(i=>{i.getType()===`handle`?this._handleTemplate=i.template:this._handleTemplate=i.template})}onClick(i){!this.$disabled()&&!this.readonly&&(this.writeModelValue(this.checked()?this.falseValue:this.trueValue),this.onModelChange(this.modelValue()),this.onChange.emit({originalEvent:i,checked:this.modelValue()}),this.input.nativeElement.focus())}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.onModelTouched()}checked(){return this.modelValue()===this.trueValue}writeControlValue(i,a){a(i),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.checked(),disabled:this.$disabled(),invalid:this.invalid()})}static ɵfac=(()=>{let i;return function(s){return(i||(i=B(t)))(s||t)}})();static ɵcmp=(function(){let i=[`handle`],a=[`input`],s=n=>({checked:n});function oe(n,o){n&1&&H_(0)}function ne(n,o){if(n&1&&j_(0,oe,1,0,`ng-container`,3),n&2){let e=h();R_(`ngTemplateOutlet`,e.handleTemplate||e._handleTemplate)(`ngTemplateOutletContext`,f3(2,s,e.checked()))}}return q({type:t,selectors:[[`p-toggleswitch`],[`p-toggleSwitch`],[`p-toggle-switch`]],contentQueries:function(o,e,l){if(o&1&&K_(l,i,4)(l,kj,4),o&2){let d;Eg(d=bg())&&(e.handleTemplate=d.first),Eg(d=bg())&&(e.templates=d)}},viewQuery:function(o,e){if(o&1&&Q_(a,5),o&2){let l;Eg(l=bg())&&(e.input=l.first)}},hostVars:7,hostBindings:function(o,e){o&1&&W_(`click`,function(d){return e.onHostClick(d)}),o&2&&(k(`data-p-checked`,e.checked())(`data-p-disabled`,e.$disabled())(`data-p`,e.dataP),zg(e.sx(`root`)),Ug(e.cn(e.cx(`root`),e.styleClass)))},inputs:{styleClass:`styleClass`,tabindex:[2,`tabindex`,`tabindex`,tS],inputId:`inputId`,readonly:[2,`readonly`,`readonly`,eS],trueValue:`trueValue`,falseValue:`falseValue`,ariaLabel:`ariaLabel`,size:[1,`size`],ariaLabelledBy:`ariaLabelledBy`,autofocus:[2,`autofocus`,`autofocus`,eS]},outputs:{onChange:`onChange`},features:[p3([se,ee,{provide:te,useExisting:t},{provide:de$1,useExisting:t}]),Uv([j]),$],decls:5,vars:22,consts:[[`input`,``],[`type`,`checkbox`,`role`,`switch`,3,`focus`,`blur`,`checked`,`pAutoFocus`,`pBind`],[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(o,e){o&1&&(Ql(0,`input`,1,0),W_(`focus`,function(){return e.onFocus()})(`blur`,function(){return e.onBlur()}),Ud(),Ql(2,`div`,2)(3,`div`,2),F$1(4,ne,1,4,`ng-container`),Ud()()),o&2&&(Ug(e.cx(`input`)),R_(`checked`,e.checked())(`pAutoFocus`,e.autofocus)(`pBind`,e.ptm(`input`)),k(`id`,e.inputId)(`required`,e.required()?``:void 0)(`disabled`,e.$disabled()?``:void 0)(`aria-checked`,e.checked())(`aria-labelledby`,e.ariaLabelledBy)(`aria-label`,e.ariaLabel)(`name`,e.name())(`tabindex`,e.tabindex),g(2),Ug(e.cx(`slider`)),R_(`pBind`,e.ptm(`slider`)),k(`data-p`,e.dataP),g(),Ug(e.cx(`handle`)),R_(`pBind`,e.ptm(`handle`)),k(`data-p`,e.dataP),g(),E(e.handleTemplate||e._handleTemplate?4:-1))},dependencies:[hf,NS,Fn,Cj,At,j],encapsulation:2})})()}return t})();var xe=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵmod=nc({type:t});static ɵinj=Zi({imports:[ie,Cj,Cj]})}return t})();export{xe as n,ie as t};