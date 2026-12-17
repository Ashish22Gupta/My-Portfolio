const files = require.context('./', false, /\.(pdf|jpe?g|png)$/);

export const getFile = (name) =>
  files.keys().includes(`./${name}`) ? files(`./${name}`) : null;
