import{i as R,o as de,s as j}from"./chunk-gB6uPMjv.js";import{$t as Uv,A as Cj,Cr as kj,Gr as p3,Gt as T,I as E,It as R_,Jn as eS,Lr as nc,Ni as z,Nt as Ql,Q as I,Qt as Ug,Rn as bg,V as F,Vr as o2,Xr as q_,Zt as Ud,_i as wS,_n as Z,b as B,c as $,ct as K_,gr as j_,ir as h,lr as hf,nt as J,q as H,qr as q,tr as g,vr as k,vt as NS,xn as Zi,z as Eg,zt as S}from"./main-46SGW6YW.js";var K=`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`;var tt={root:({instance:t})=>[`p-tag p-component`,{"p-tag-info":t.severity===`info`,"p-tag-success":t.severity===`success`,"p-tag-warn":t.severity===`warn`,"p-tag-danger":t.severity===`danger`,"p-tag-secondary":t.severity===`secondary`,"p-tag-contrast":t.severity===`contrast`,"p-tag-rounded":t.rounded}],icon:`p-tag-icon`,label:`p-tag-label`};var L=(()=>{class t extends o2{name=`tag`;style=K;classes=tt;static ɵfac=(()=>{let o;return function(s){return(o||(o=B(t)))(s||t)}})();static ɵprov=J({token:t,factory:t.ɵfac})}return t})();var U=new I(`TAG_INSTANCE`);var et=(()=>{class t extends R{componentName=`Tag`;$pcTag=S(U,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=S(j,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;severity;value;icon;rounded;iconTemplate;templates;_iconTemplate;_componentStyle=S(L);onAfterContentInit(){this.templates?.forEach(o=>{o.getType()===`icon`&&(this._iconTemplate=o.template)})}get dataP(){return this.cn({rounded:this.rounded,[this.severity]:this.severity})}static ɵfac=(()=>{let o;return function(s){return(o||(o=B(t)))(s||t)}})();static ɵcmp=(function(){let o=[`icon`],r=[`*`];function s(n,a){if(n&1&&q_(0,`span`,3),n&2){let e=h(2);Ug(e.cx(`icon`)),R_(`ngClass`,e.icon)(`pBind`,e.ptm(`icon`))}}function W(n,a){if(n&1&&F(0,s,1,4,`span`,2),n&2){let e=h();E(e.icon?0:-1)}}function X(n,a){}function Y(n,a){n&1&&j_(0,X,0,0,`ng-template`)}function Z$1(n,a){if(n&1&&(Ql(0,`span`,1),j_(1,Y,1,0,null,4),Ud()),n&2){let e=h();Ug(e.cx(`icon`)),R_(`pBind`,e.ptm(`icon`)),g(),R_(`ngTemplateOutlet`,e.iconTemplate||e._iconTemplate)}}return q({type:t,selectors:[[`p-tag`]],contentQueries:function(a,e,x){if(a&1&&K_(x,o,4)(x,kj,4),a&2){let p;Eg(p=bg())&&(e.iconTemplate=p.first),Eg(p=bg())&&(e.templates=p)}},hostVars:3,hostBindings:function(a,e){a&2&&(k(`data-p`,e.dataP),Ug(e.cn(e.cx(`root`),e.styleClass)))},inputs:{styleClass:`styleClass`,severity:`severity`,value:`value`,icon:`icon`,rounded:[2,`rounded`,`rounded`,eS]},features:[p3([L,{provide:U,useExisting:t},{provide:de,useExisting:t}]),Uv([j]),$],ngContentSelectors:r,decls:5,vars:6,consts:[[3,`class`,`pBind`],[3,`pBind`],[3,`class`,`ngClass`,`pBind`],[3,`ngClass`,`pBind`],[4,`ngTemplateOutlet`]],template:function(a,e){a&1&&(z(),T(0),F(1,W,1,1),F(2,Z$1,2,4,`span`,0),Ql(3,`span`,1),Z(4),Ud()),a&2&&(g(),E(!e.iconTemplate&&!e._iconTemplate?1:-1),g(),E(e.iconTemplate||e._iconTemplate?2:-1),g(),Ug(e.cx(`label`)),R_(`pBind`,e.ptm(`label`)),g(),H(e.value))},dependencies:[hf,wS,NS,Cj,j],encapsulation:2})})()}return t})();var bt=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵmod=nc({type:t});static ɵinj=Zi({imports:[et,Cj,Cj]})}return t})();export{et as n,bt as t};