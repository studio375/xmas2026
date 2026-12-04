import React from "react";
import parse from 'html-react-parser';

interface ArcadeTextProps{
    Tag?:React.ElementType,
    children:React.ReactNode,
    addClassName?:string,
    ref?: React.Ref<any>
}
export default function ArcadeText({Tag = 'h2', ref=null, addClassName, children}:ArcadeTextProps){
    return <Tag ref={ref} className={`font-press ${addClassName || ''}`}>{typeof children === 'string' ? parse(children) : children}</Tag>
}