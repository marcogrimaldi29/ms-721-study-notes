{
  theme: "dark",
  // Accessible colours on top of Mermaid's dark theme (WCAG 2.2 AA audit,
  // December 2026). Without this file the theme's empty config left Mermaid
  // on its light default, whose #333 arrows were 1.2:1 on the page.
  // Measured against the page background, #27262b:
  //  - flowchart labels #ccc on #1f2020 are 10.2:1, and arrows 10.0:1;
  //  - edge labels: #ccc on #3d3d3d is 6.8:1 (the theme's #585858 was 4.4:1);
  //  - mind map sections (cScale1–11): light fills with #1a1a1a labels,
  //    5.8–13.5:1, and their lines 5.0–11.6:1 on the page. cScaleInv colours
  //    each node's underline, which matches its fill so the line disappears;
  //  - mind map root (git0): white on #006f79, 5.9:1;
  //  - pie slices use the same cScale fills, drawn solid (pieOpacity 1;
  //    at the default 0.7 the red slice's label was 3.7:1), with dark
  //    labels at 5.8:1 or more.
  themeVariables: {
    edgeLabelBackground: "#3d3d3d",
    git0: "#006f79",
    gitBranchLabel0: "#ffffff",
    pieOpacity: "1",
    pieSectionTextColor: "#1a1a1a",
    cScale1: "#80deea",  cScaleInv1: "#80deea",  cScaleLabel1: "#1a1a1a",
    cScale2: "#f4b400",  cScaleInv2: "#f4b400",  cScaleLabel2: "#1a1a1a",
    cScale3: "#90caf9",  cScaleInv3: "#90caf9",  cScaleLabel3: "#1a1a1a",
    cScale4: "#e57373",  cScaleInv4: "#e57373",  cScaleLabel4: "#1a1a1a",
    cScale5: "#a5d6a7",  cScaleInv5: "#a5d6a7",  cScaleLabel5: "#1a1a1a",
    cScale6: "#b39ddb",  cScaleInv6: "#b39ddb",  cScaleLabel6: "#1a1a1a",
    cScale7: "#ffab91",  cScaleInv7: "#ffab91",  cScaleLabel7: "#1a1a1a",
    cScale8: "#80cbc4",  cScaleInv8: "#80cbc4",  cScaleLabel8: "#1a1a1a",
    cScale9: "#f48fb1",  cScaleInv9: "#f48fb1",  cScaleLabel9: "#1a1a1a",
    cScale10: "#c5e1a5", cScaleInv10: "#c5e1a5", cScaleLabel10: "#1a1a1a",
    cScale11: "#ffe082", cScaleInv11: "#ffe082", cScaleLabel11: "#1a1a1a"
  }
}
