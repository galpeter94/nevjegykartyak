import { PropsWithChildren } from 'react'
import styles from '../styles/NameCardList.module.css'

export const Container = ( {children}:PropsWithChildren ) => 
<div className={styles.cumo}>
    {children}
</div>