const fs = require('fs');

['Dashboard.tsx', 'StationMap.tsx', 'SystemBio.tsx', 'TestLogs.tsx', 'App.tsx'].forEach(f => {
    let p = 'c:/RnD/lasitha-site/src/' + f;
    if(!fs.existsSync(p)) return;
    let d = fs.readFileSync(p, 'utf8');
    
    // Remove unused imports
    d = d.replace(/import \{ motion, AnimatePresence \} from "framer-motion";\n/g, '');
    d = d.replace(/import \{ motion \} from "framer-motion";\n/g, '');
    d = d.replace(/import \{ motion \} from 'framer-motion';\n/g, '');
    
    // Fix SVG tags and attributes
    d = d.replace(/fegaussianblur/g, 'feGaussianBlur');
    d = d.replace(/femergenode/g, 'feMergeNode');
    d = d.replace(/femerge/g, 'feMerge');
    d = d.replace(/stddeviation/g, 'stdDeviation');
    d = d.replace(/attributename/g, 'attributeName');
    d = d.replace(/repeatcount/g, 'repeatCount');
    d = d.replace(/stroke-width/g, 'strokeWidth');
    d = d.replace(/stroke-dasharray/g, 'strokeDasharray');
    
    // Fix rows
    d = d.replace(/rows="3"/g, 'rows={3}');
    
    fs.writeFileSync(p, d);
});
console.log("Successfully formatted.");
