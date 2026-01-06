(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/services/[slug]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SubServicePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$MyUserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/MyUserContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function SubServicePage() {
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$context$2f$MyUserContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MyUserContext"]);
    if (!context) return null;
    const { fetchServiceDetails, serviceDetails } = context;
    const { slug } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SubServicePage.useEffect": ()=>{
            console.log(slug);
            if (slug) {
                fetchServiceDetails(slug);
            }
        }
    }["SubServicePage.useEffect"], [
        slug
    ]);
    // if (loading) {
    //   return <p className="text-center py-10">Loading...</p>;
    // }
    if (!serviceDetails) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-center py-10",
            children: "Service not found"
        }, void 0, false, {
            fileName: "[project]/app/services/[slug]/page.tsx",
            lineNumber: 56,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false);
} // import { Faqs } from "@/components/Ui/Faqs";
 // import { NonSurgical } from "@/components/Services/NonSurgical";
 // import { SubServiceIntro1 } from "@/components/Services/SubServiceIntro1";
 // import { SubServiceIntro2 } from "@/components/Services/SubServiceIntro2";
 // import { SubServicePara } from "@/components/Services/SubServicePara";
 // import { Surgical } from "@/components/Services/Surgical";
 // import { PageBanner } from "@/components/Ui/PageBanner";
 // import { servicesData } from "@/data/serviceData";
 // export default function SubService() {
 //   const service = servicesData[0];
 //   return (
 //     <>
 //       <PageBanner title={service.title} />
 //       <SubServicePara heading={service.title} list={service.description} />
 //       <SubServiceIntro1 heading="Why is it needed?" list={service.introlist1} />
 //       <SubServiceIntro2 heading="Why is it done?" list={service.introlist2} />
 //       <Surgical heading="Surgical Treatments" list={service.surgical} />
 //       <NonSurgical
 //         heading="Noon-Surgical Treatments"
 //         list={service.nonsurgical}
 //       />
 //       <Faqs />
 //     </>
 //   );
 // }
_s(SubServicePage, "jYsxiQYMQrzDAM625I4Z0saPCx0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = SubServicePage;
var _c;
__turbopack_context__.k.register(_c, "SubServicePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_47439693._.js.map