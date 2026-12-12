function I(){const a=window.ReactJSXRuntime;if(!a)throw new Error("Nebula plugin JSX runtime host is not loaded.");return a}const w=I();w.Fragment;const t=w.jsx,n=w.jsxs;function P(){const a=window.InertiaReact;if(!a)throw new Error("Nebula plugin Inertia runtime host is not loaded.");return a}const i=P();i.Deferred;const A=i.Head,M=i.Link;i.WhenVisible;i.createInertiaApp;i.router;i.useForm;i.usePage;i.usePoll;i.usePrefetch;i.useRemember;const x=window.NebulaCMS?.ui?.v1;if(!x)throw new Error("This plugin requires NebulaCMS UI v1. Update the CMS and reload the page.");const{cn:K,InputError:Y,AdminLayout:D,PageHeader:T,DataTable:Z,Alert:Q,AlertDescription:ee,AlertTitle:ae,Badge:u,Button:j,Card:m,CardContent:h,CardDescription:p,CardHeader:g,CardTitle:b,Dialog:te,DialogContent:ne,DialogDescription:re,DialogFooter:ie,DialogHeader:le,DialogTitle:se,DialogTrigger:oe,Input:ce,Label:de,Pagination:ue,Progress:me,Select:he,SelectContent:pe,SelectItem:ge,SelectTrigger:be,SelectValue:fe,Switch:we,Table:xe,TableBody:ke,TableCell:ye,TableHead:Ne,TableHeader:Se,TableRow:Ce,Textarea:ve}=x;function L(){const a=window.React;if(!a)throw new Error("Nebula plugin runtime host is not loaded.");return a}const e=L();e.Children;e.Component;e.Fragment;e.Profiler;e.PureComponent;e.StrictMode;e.Suspense;e.cloneElement;e.createContext;const f=e.createElement;e.createRef;const k=e.forwardRef;e.isValidElement;e.lazy;e.memo;e.startTransition;e.use;e.useActionState;e.useCallback;e.useContext;e.useDebugValue;e.useDeferredValue;e.useEffect;e.useId;e.useImperativeHandle;e.useInsertionEffect;e.useLayoutEffect;e.useMemo;e.useOptimistic;e.useReducer;e.useRef;e.useState;e.useSyncExternalStore;e.useTransition;/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),y=(...a)=>a.filter((r,l,o)=>!!r&&r.trim()!==""&&o.indexOf(r)===l).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=k(({color:a="currentColor",size:r=24,strokeWidth:l=2,absoluteStrokeWidth:o,className:s="",children:c,iconNode:N,...S},C)=>f("svg",{ref:C,...z,width:r,height:r,stroke:a,strokeWidth:o?Number(l)*24/Number(r):l,className:y("lucide",s),...S},[...N.map(([v,R])=>f(v,R)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=(a,r)=>{const l=k(({className:o,...s},c)=>f(_,{ref:c,iconNode:r,className:y(`lucide-${E(a)}`,o),...s}));return l.displayName=`${a}`,l};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],$=d("ArrowRight",H);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],B=d("Package",V);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",key:"w46dr5"}]],J=d("Puzzle",F);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],q=d("Rocket",U);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],O=d("Wrench",W);function G({plugin:a,features:r,fileMap:l}){const o=[{title:"Dashboard",href:route("admin.dashboard")},{title:"Starter Plugin"}];return n(D,{breadcrumbs:o,children:[t(A,{title:"Starter Inertia Prebuilt"}),n("div",{className:"admin-page space-y-6",children:[n("div",{className:"bg-card flex flex-col gap-4 rounded-2xl border p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between",children:[n("div",{className:"space-y-3",children:[n("div",{className:"flex items-center gap-3",children:[t("div",{className:"bg-primary/10 text-primary rounded-xl p-3",children:t(q,{className:"h-6 w-6"})}),n("div",{children:[t(T,{title:a.name}),t("p",{className:"text-muted-foreground text-sm",children:"Starter plugin untuk admin page Inertia prebuilt yang siap dipaketkan ke shared hosting."})]})]}),n("div",{className:"flex flex-wrap gap-2",children:[n(u,{variant:"secondary",children:["Slug: ",a.slug]}),n(u,{children:["v",a.version]}),t(u,{variant:"outline",children:"inertia-prebuilt"})]})]}),t(M,{href:route("admin.plugins.index"),children:n(j,{variant:"outline",children:["Lihat Plugin Manager",t($,{className:"ml-2 h-4 w-4"})]})})]}),n("div",{className:"grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]",children:[n(m,{children:[n(g,{children:[n(b,{className:"flex items-center gap-2",children:[t(J,{className:"text-primary h-5 w-5"}),"Yang Ditunjukkan Starter Ini"]}),t(p,{children:"Gunakan struktur ini sebagai baseline saat membuat plugin admin baru berbasis React/Inertia."})]}),t(h,{className:"space-y-3",children:r.map(s=>t("div",{className:"rounded-lg border border-dashed px-4 py-3 text-sm",children:s},s))})]}),n(m,{children:[n(g,{children:[n(b,{className:"flex items-center gap-2",children:[t(B,{className:"text-primary h-5 w-5"}),"File Penting"]}),t(p,{children:"Ini file minimum yang perlu ada agar plugin prebuilt bisa di-scan, diaktifkan, dan dirender."})]}),t(h,{className:"space-y-2",children:l.map(s=>t("div",{className:"bg-muted rounded-md px-3 py-2 font-mono text-xs",children:s},s))})]})]}),n(m,{children:[n(g,{children:[n(b,{className:"flex items-center gap-2",children:[t(O,{className:"text-primary h-5 w-5"}),"Langkah Clone Menjadi Plugin Baru"]}),t(p,{children:"Ubah slug, namespace, route, judul halaman, lalu rebuild dist plugin sebelum di-zip."})]}),t(h,{children:n("ol",{className:"text-muted-foreground list-decimal space-y-2 pl-5 text-sm",children:[t("li",{children:"Copy folder plugin ini ke slug baru."}),t("li",{children:"Ganti nama plugin dan mapping komponen di plugin.json."}),t("li",{children:"Sesuaikan controller PHP dan route admin plugin."}),t("li",{children:"Ubah UI React di halaman starter ini."}),t("li",{children:"Jalankan build prebuilt lokal, lalu paketkan folder plugin beserta dist."})]})})]})]})]})}const X={"Plugins/StarterInertiaPrebuilt/Admin/Index":G};for(const[a,r]of Object.entries(X)){if(window.NebulaCMS?.registerInertiaPage){window.NebulaCMS.registerInertiaPage(a,r);continue}window.NebulaPlugins??={},window.NebulaPlugins[a]=r}
