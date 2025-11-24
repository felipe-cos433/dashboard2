// Simulación de datos
const queries = [];
for(let i=0;i<10;i++){
  queries.push({
    barras: Array.from({length:5}, ()=>Math.floor(Math.random()*100)),
    torta: Array.from({length:4}, ()=>Math.floor(Math.random()*100)),
    inventada: Math.floor(Math.random()*50)
  });
}

// Gráficas de barras
const barrasCtx = document.getElementById('barras').getContext('2d');
new Chart(barrasCtx, {
  type: 'bar',
  data: {
    labels: ['A','B','C','D','E'],
    datasets: queries.slice(0,3).map((q,i)=>({
      label: `Query ${i+1}`,
      data: q.barras,
      backgroundColor: `rgba(${50*i},99,132,0.5)`
    }))
  },
  options: { responsive:true }
});

// Gráficas de torta
const tortaCtx = document.getElementById('torta').getContext('2d');
new Chart(tortaCtx, {
  type: 'pie',
  data: {
    labels: ['W','X','Y','Z'],
    datasets: queries.slice(0,3).map((q,i)=>({
      label: `Query ${i+1}`,
      data: q.torta,
      backgroundColor: ['red','blue','green','yellow']
    }))
  },
  options: { responsive:true }
});

// Gráfica inventada
const inventadaCtx = document.getElementById('inventada').getContext('2d');
new Chart(inventadaCtx, {
  type: 'line',
  data: {
    labels: ['P','Q','R','S','T'],
    datasets: [{
      label: 'Inventada',
      data: queries.slice(0,5).map(q => q.inventada),
      borderColor: 'orange',
      fill: false
    }]
  },
  options: { responsive:true }
});
