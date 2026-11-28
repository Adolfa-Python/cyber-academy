// Adapted from Magic UI's Shimmer Button, discovered on 21st.dev. See THIRD_PARTY_NOTICES.md.
import React from 'react';
import {Icon} from '../core.jsx';
export function ShimmerButton({children,className='',icon='right',loading=false,disabled,...props}){
 return <button {...props} disabled={disabled||loading} className={'button shimmer-button '+className}><span className="shimmer-spark" aria-hidden="true"><span><span/></span></span><span className="shimmer-backdrop" aria-hidden="true"/><span className="shimmer-label">{loading&&<Icon name="loader" className="spin" size={19}/>}<span>{children}</span>{icon&&!loading&&<Icon name={icon} size={19}/>}</span><span className="shimmer-highlight" aria-hidden="true"/></button>;
}
