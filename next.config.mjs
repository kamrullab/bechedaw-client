export default {async rewrites(){return [{source:'/api/:path*',destination:(process.env.API_URL||'https://bechedaw-api-kamrullab.vercel.app')+'/api/:path*'}]}}
