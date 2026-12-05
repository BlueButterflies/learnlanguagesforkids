const polygon = (n, r = 37) => Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
}).join(' ');

const star = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 ? 17 : 40;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
}).join(' ');

const faces = (vertices, polygons) => {
    const projected = vertices.map(([x,y,z]) => [0.866*x+0.5*z, -0.25*x+0.866*y+0.433*z, -0.433*x-0.5*y+0.75*z]);
    const scale = 38 / Math.max(...projected.flatMap(([x,y]) => [Math.abs(x),Math.abs(y)]));
    return polygons.map((face, i) => ({face,i,depth:face.reduce((s,j)=>s+projected[j][2],0)/face.length})).sort((a,b)=>a.depth-b.depth).map(({face,i}) => (
        <polygon key={i} points={face.map(j=>`${50+projected[j][0]*scale},${50-projected[j][1]*scale}`).join(' ')} fill={['#6264A5','#9294CB','#454780'][i%3]} stroke="#454780" strokeWidth="1" strokeLinejoin="round" />
    ));
};

// Convex hull faces, including coplanar vertices of pentagonal faces.
const hull = vertices => {
    const result = new Map();
    const sub = (a,b)=>a.map((v,i)=>v-b[i]);
    const dot = (a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
    const cross = (a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    for(let i=0;i<vertices.length;i++) for(let j=i+1;j<vertices.length;j++) for(let k=j+1;k<vertices.length;k++) {
        const n=cross(sub(vertices[j],vertices[i]),sub(vertices[k],vertices[i]));
        if(dot(n,n)<1e-10) continue;
        const distances=vertices.map(v=>dot(n,sub(v,vertices[i])));
        if(distances.some(d=>d>1e-7)&&distances.some(d=>d< -1e-7)) continue;
        const ids=distances.flatMap((d,l)=>Math.abs(d)<1e-7?[l]:[]);
        const key=ids.join(',');
        if(result.has(key)) continue;
        const center=[0,1,2].map(a=>ids.reduce((s,l)=>s+vertices[l][a],0)/ids.length);
        const u=sub(vertices[ids[0]],center), v=cross(n,u);
        const norm=Math.sqrt(dot(v,v)/dot(u,u));
        ids.sort((a,b)=>Math.atan2(dot(sub(vertices[a],center),v)/norm,dot(sub(vertices[a],center),u))-Math.atan2(dot(sub(vertices[b],center),v)/norm,dot(sub(vertices[b],center),u)));
        result.set(key,ids);
    }
    return [...result.values()];
};
const phi=(1+Math.sqrt(5))/2;
const signs=[-1,1];
const ico=signs.flatMap(a=>signs.flatMap(b=>[[0,a,b*phi],[a,b*phi,0],[b*phi,0,a]]));
const cube=signs.flatMap(a=>signs.flatMap(b=>signs.map(c=>[a,b,c])));
const dodeca=[...cube,...signs.flatMap(a=>signs.flatMap(b=>[[0,a/phi,b*phi],[a/phi,b*phi,0],[b*phi,0,a/phi]]))];
const solids={cube,cuboid:cube.map(([x,y,z])=>[x*1.5,y*.7,z]),tetrahedron:[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]],octahedron:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],icosahedron:ico,dodecahedron:dodeca,pyramid:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[0,1.4,0]],'triangular-prism':[[-1,-1,-1],[1,-1,-1],[0,1,-1],[-1,-1,1],[1,-1,1],[0,1,1]]};
const solidFaces=Object.fromEntries(Object.entries(solids).map(([id,v])=>[id,hull(v)]));
const polygons={pentagon:5,hexagon:6,heptagon:7,octagon:8,nonagon:9,decagon:10};
const paths={triangle:'M50 10 L91 81 H9 Z','equilateral-triangle':'M50 10 L91 81 H9 Z','isosceles-triangle':'M50 8 L76 90 H24 Z','scalene-triangle':'M18 15 L91 80 H8 Z','right-triangle':'M15 12 V85 H88 Z',heart:'M50 87 C40 76 8 56 8 32 C8 8 38 4 50 25 C62 4 92 8 92 32 C92 56 60 76 50 87 Z',semicircle:'M10 65 A40 40 0 0 1 90 65 Z',crescent:'M72 10 A42 42 0 1 0 72 90 A43 43 0 0 1 72 10 Z',arrow:'M8 36 H57 V15 L94 50 L57 85 V64 H8 Z',rhombus:'M50 8 L88 50 L50 92 L12 50 Z',parallelogram:'M30 20 H92 L70 80 H8 Z',trapezoid:'M30 20 H70 L92 80 H8 Z',kite:'M50 5 L85 36 L50 95 L15 36 Z',sector:'M50 50 L50 10 A40 40 0 0 1 90 50 Z',segment:'M15 30 A40 40 0 0 1 85 30 Z'};
const ShapeIcon = ({ shape }) => {
    let drawing;
    if(Object.hasOwn(solids,shape)) drawing=faces(solids[shape],solidFaces[shape]);
    else if(Object.hasOwn(polygons,shape)) drawing=<polygon points={polygon(polygons[shape])}/>;
    else if(Object.hasOwn(paths,shape)) drawing=<path d={paths[shape]}/>;
    else switch(shape){
        case 'circle': drawing=<circle cx="50" cy="50" r="37"/>; break;
        case 'square': drawing=<rect x="15" y="15" width="70" height="70"/>; break;
        case 'rectangle': drawing=<rect x="8" y="26" width="84" height="48"/>; break;
        case 'oval': drawing=<ellipse cx="50" cy="50" rx="28" ry="41"/>; break;
        case 'ellipse': drawing=<ellipse cx="50" cy="50" rx="42" ry="25"/>; break;
        case 'star': drawing=<polygon points={star}/>; break;
        case 'annulus': drawing=<path fillRule="evenodd" d="M50 9 A41 41 0 1 0 50 91 A41 41 0 1 0 50 9 Z M50 30 A20 20 0 1 0 50 70 A20 20 0 1 0 50 30 Z"/>; break;
        case 'sphere': drawing=<><circle cx="50" cy="50" r="39"/><ellipse cx="50" cy="50" rx="39" ry="13" fill="none" stroke="#C8C9EC" strokeWidth="2"/><ellipse cx="50" cy="50" rx="15" ry="39" fill="none" stroke="#C8C9EC" strokeWidth="2"/></>; break;
        case 'cylinder': drawing=<><path d="M20 24 V76 A30 12 0 0 0 80 76 V24 Z"/><ellipse cx="50" cy="24" rx="30" ry="12" fill="#9294CB"/></>; break;
        case 'cone': drawing=<><path d="M50 8 L14 78 Q50 100 86 78 Z"/><ellipse cx="50" cy="78" rx="36" ry="12" fill="#454780"/></>; break;
        case 'hemisphere': drawing=<><path d="M10 38 A40 40 0 0 0 90 38 Z"/><ellipse cx="50" cy="38" rx="40" ry="13" fill="#9294CB"/></>; break;
        default: return null;
    }
    return <svg className="learning-shape-icon" viewBox="0 0 100 100" width="80" height="80" fill="#6264A5" aria-hidden="true" focusable="false">{drawing}</svg>;
};
export default ShapeIcon;
