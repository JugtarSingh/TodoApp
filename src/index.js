const {serverConfig} = require('./config');
const express = require('express');
const apiRoutes = require('./routers')
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.use('/api',apiRoutes);

app.listen (serverConfig.PORT , ()=>{
    console.log(`Server is running on port ${serverConfig.PORT}`);
})