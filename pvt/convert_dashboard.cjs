const fs = require('fs');
const path = require('path');

function convertHtmlToTsx(htmlPath, tsxPath, componentName, personalReplacer = null) {
    let html = fs.readFileSync(htmlPath, 'utf8');
    
    // Extract the <main> block
    let match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
    if (!match) throw new Error("main tag not found in " + htmlPath);
    let mainContent = match[1];

    // JSX corrections
    mainContent = mainContent.replace(/class=/g, 'className=');
    mainContent = mainContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
    mainContent = mainContent.replace(/<img([^>]*)>/g, (m) => m.endsWith('/>') ? m : m.replace('>', '/>'));
    mainContent = mainContent.replace(/<input([^>]*)>/g, (m) => m.endsWith('/>') ? m : m.replace('>', '/>'));
    mainContent = mainContent.replace(/<path([^>]*)>/g, (m) => m.endsWith('/>') ? m : m.replace('>', '/>'));
    mainContent = mainContent.replace(/viewbox=/g, 'viewBox=');
    mainContent = mainContent.replace(/<br>/g, '<br/>');
    
    // Convert style="..." to style={{...}}
    mainContent = mainContent.replace(/style="([^"]*)"/g, (match, styleString) => {
        let styleObj = {};
        styleString.split(';').forEach(rule => {
            let parts = rule.split(':');
            if (parts.length === 2) {
                let key = parts[0].trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                let val = parts[1].trim();
                styleObj[key] = val;
            }
        });
        return `style={${JSON.stringify(styleObj)}}`;
    });

    if (personalReplacer) {
        mainContent = personalReplacer(mainContent);
    }

    let code = `import { motion } from "framer-motion";

export default function ${componentName}() {
  return (
    <>
${mainContent}
    </>
  );
}
`;
    fs.writeFileSync(tsxPath, code);
    console.log("Written " + tsxPath);
}

// 1. Dashboard
convertHtmlToTsx(
    'c:/RnD/lasitha-site/dashboard_new.html', 
    'c:/RnD/lasitha-site/src/Dashboard.tsx', 
    'Dashboard',
    (content) => {
        let text = content.replace(
            /(Engineering <br\/>[\s\n]*<span className="text-primary terminal-cursor">)Autonomous Stability(<\/span>)/,
            '$1LASITHA WIJENAYAKE$2'
        );
        text = text.replace(
            /Senior SDET specializing in scalable automation frameworks, AI-driven test strategies, and high-integrity CI\/CD pipelines\. Orchestrating quality at the speed of deployment\./,
            'Software Developer in Test @ Trackman | Cypress.io Ambassador.<br/>Crafting advanced automation solutions to elevate software quality and infrastructure.'
        );
        return text;
    }
);

// 2. System Bio
convertHtmlToTsx(
    'c:/RnD/lasitha-site/bio_new.html',
    'c:/RnD/lasitha-site/src/SystemBio.tsx',
    'SystemBio',
    (content) => {
        // Change avatar URL
        let text = content.replace(/https:\/\/lh3\.googleusercontent\.com\/[^"']*/, '/profile-pic.png');
        
        // Update Bio details
        text = text.replace(/Specializing in the architecture of unbreakable test ecosystems.*?technical entropy\./s, 
            'With a Bachelor of Computer Science from University College Dublin, my journey has led to Trackman as a Software Developer in Test. I craft advanced automation solutions to elevate software quality.');
        
        text = text.replace(/Bridging the gap between creative fluidly and machine-like precision.*?system health\./s, 
            'At the core of my expertise is a robust command of Cypress, empowering me to build and maintain effective test strategies. My drive is fueled by the pursuit of excellence in software quality via scalable RPA and automation.');
        
        return text;
    }
);

// 3. Test Logs
convertHtmlToTsx(
    'c:/RnD/lasitha-site/logs_new.html',
    'c:/RnD/lasitha-site/src/TestLogs.tsx',
    'TestLogs'
);

// 4. Station Map
convertHtmlToTsx(
    'c:/RnD/lasitha-site/map_new.html',
    'c:/RnD/lasitha-site/src/StationMap.tsx',
    'StationMap'
);
