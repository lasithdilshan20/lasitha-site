const fs = require('fs');

['Dashboard.tsx', 'StationMap.tsx', 'SystemBio.tsx', 'TestLogs.tsx'].forEach(file => {
    let p = 'c:/RnD/lasitha-site/src/' + file;
    let content = fs.readFileSync(p, 'utf8');

    // Fix the double slash / path ending issue that broke XML parser.
    content = content.replace(/<path([^>]*)(\/?)><\/path>/g, '<path$1></path>');
    content = content.replace(/<path([^>]*)(\/?)>/g, (m) => {
        if(m.includes('</path>')) return m;
        // if it's already self closing
        if(m.endsWith('/>')) return m;
        return m.replace(/>$/, '/>');
    });
    
    // Actually we just replaced `<path>` with `<path/>`, but what if it was `<path d="..."></path>`?
    // Oh, the script did: m.replace('>', '/>'), making `<path d="...">` into `<path d="..."/>`.
    // And then `</path>` was left as text! Meaning it's interpreted as `</path>` text node but also closing a tag that's self closed! Wait, no! `</path>` is parsed as a closing tag for `<svg>` if the inner `<path/>` is self-closing, thus messing up the tag tree!
    // Let's just fix it properly:
    content = content.replace(/<path([^>]*)(\/?)><\/path>/g, '<path$1/>');
    content = content.replace(/<\/path>/g, '');
    
    // Also `/>>` issue?
    content = content.replace(/\/>>/g, '/>');

    // Input tag
    content = content.replace(/<input([^>]*)(\/?)><\/input>/g, '<input$1/>');
    
    // Remove lingering `</input>`
    content = content.replace(/<\/input>/g, '');
    
    // Remove lingering `</img>`
    content = content.replace(/<\/img>/g, '');

    fs.writeFileSync(p, content);
});
console.log("Fixed files!");
