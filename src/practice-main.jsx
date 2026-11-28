import React from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './App.jsx';
import './styles.css';
import './design.css';
createRoot(document.getElementById('root')).render(<><div className="practice-banner">Demonstração · progresso somente neste navegador · sem contas reais</div><App/></>);
