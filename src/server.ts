import app from "./app"
import { prisma } from "./lib/prisma"

const PORT = process.env.PORT || 3000
async function server(){
     


    try{
        await prisma.$disconnect();
         app.listen(PORT, () => {
           console.log(`Server is running on porty ${PORT}`);
         });
    }catch (error){
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    }



   
}

server()