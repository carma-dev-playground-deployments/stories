import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{D as s,R as l,a as p,r as d}from"./resolution-by-fov-and-range-plot-CLvzTO3k.js";import{G as x,a as o}from"./mercator-zoom.shared-C-u9gcrJ.js";import"./index-yBjzXJbu.js";import"./index-LpBWhHPZ.js";import"./angles-DgXHd8gn.js";import"./pi-Cladesmr.js";import"./camera-local-mercator-fit-7hyw4DqR.js";import"./iframe-CASVoIP7.js";import"./three.module-D1OMmcgL.js";import"./negative-pi-to-pi-B-FiLZ9M.js";import"./geo-DSFKOqfX.js";import"./zoom-BADcZy_j.js";import"./___vite-browser-external_commonjs-proxy-000WUWcs.js";import"./StripChartPanel-ByGJgewE.js";import"./index-C0hQrCHR.js";import"./index-C57Dxr7t.js";import"./index-B6ujFmsw.js";import"./ControlButtonStyler-CgkvwSHV.js";import"./button-CUxodw4i.js";import"./useLineSegmentVisualizers-B-ecQyP3.js";import"./clamp-co6UzHBn.js";import"./index-B7MBQoG8.js";import"./angle-normalization-CTQB7zQZ.js";import"./geometry2d-Cq8nIOCT.js";const B={title:"Map Navigation/Camera and Scale",id:"geo",args:{xAxisMode:s.FOV_DEG},argTypes:{xAxisMode:{options:Object.values(s),control:{type:"inline-radio"},description:"Horizontal axis as direct FOV degrees, log(fov), or log(tan(fov / 2))."}},parameters:{layout:"fullscreen"}},t={name:"Range by FOV and Resolution",render:n=>e.jsxs(x,{label:"Range by FOV Overview",values:[d(n.xAxisMode),"compare range and resolution views"],children:[e.jsxs("section",{style:o.layout.intro,children:[e.jsx("p",{style:o.text.introText,children:"Dolly zoom trades field of view against distance to keep subject size fixed."}),e.jsx("p",{style:o.text.introText,children:"range = k / tan(fov / 2)"}),e.jsx("p",{style:o.text.introText,children:"The upper plot shows range as the output. The lower plot shows the matching center resolution instead."})]}),e.jsx("section",{style:o.layout.panel,children:e.jsx(l,{xAxisMode:n.xAxisMode})}),e.jsx("section",{style:o.layout.panel,children:e.jsx(p,{xAxisMode:n.xAxisMode})})]})};var r,a,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  name: "Range by FOV and Resolution",
  render: args => <GeoChartStoryFrame label="Range by FOV Overview" values={[readDollyZoomXAxisStatusValue(args.xAxisMode), "compare range and resolution views"]}>
      <section style={GEO_STORY_STYLES.layout.intro}>
        <p style={GEO_STORY_STYLES.text.introText}>
          Dolly zoom trades field of view against distance to keep subject size
          fixed.
        </p>
        <p style={GEO_STORY_STYLES.text.introText}>range = k / tan(fov / 2)</p>
        <p style={GEO_STORY_STYLES.text.introText}>
          The upper plot shows range as the output. The lower plot shows the
          matching center resolution instead.
        </p>
      </section>
      <section style={GEO_STORY_STYLES.layout.panel}>
        <RangeByFovAndResolutionPanel xAxisMode={args.xAxisMode} />
      </section>
      <section style={GEO_STORY_STYLES.layout.panel}>
        <ResolutionByFovAndRangePanel xAxisMode={args.xAxisMode} />
      </section>
    </GeoChartStoryFrame>
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};const z=["RangeByFovAndResolution"];export{t as RangeByFovAndResolution,z as __namedExportsOrder,B as default};
