import React from 'react';
import logo from './logo.svg';
import { NameCardList, users } from './components/NameCardList';
import { Container } from './components/Container';
//import styles from '../src/styles/NameCardList.module.css'


function App() {
  return (
    
      <NameCardList array={users}/>
    
  );
}

export default App;
