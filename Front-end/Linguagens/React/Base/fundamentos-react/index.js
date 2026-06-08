const root = document.getElementById('root');
const element = React.createElement('p', null, 'Olá, mundo!');
const reactRoot = ReactDOM.createRoot(root);

reactRoot.render(element);

