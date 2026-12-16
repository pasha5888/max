import {useId} from 'react';
export default function BrandLogo({className}:{className?:string}){
const id=useId().replace(/[^a-zA-Z0-9_-]/g,'');
return <svg className={className} viewBox="0 0 1774 887" role="img" aria-label="PROBUNGEE — У каждой мечты должны быть крылья" xmlns="http://www.w3.org/2000/svg"><defs><filter id={'pb-logo-'+id} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0.015 0 0.035 -0.75 0.75 0 0 0.14 -0.65 0 0.65 0 0.28 0 0 1.15 0 -0.035"/></filter></defs><image href="/approved-logo.png" width="1774" height="887" filter={'url(#pb-logo-'+id+')'}/></svg>
}