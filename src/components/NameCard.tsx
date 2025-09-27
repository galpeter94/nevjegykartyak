import { FC, PropsWithChildren, useState } from 'react'
import styles from '../styles/NameCard.module.css'

export type NameCardProps = PropsWithChildren <{
    img: string,
    name: string,
    //p: string,
    //li: string,
}>

export const NameCard : FC<NameCardProps> = ({img, name, children}) => {
    
    const [called, setCalled] = useState(false);
    console.log("Állapot, mállapot", name, called);

    const handleClick = () => {
        setCalled(!called);
    }
    
    return <div className={`${styles.container} ${called && styles.called}`} onClick={handleClick}>
        
        <img src={img} />
        <span>{name}</span>
        {/* <p>{p}</p> 
        <ul>{li}</ul> */}
        {children}
    </div>
}