import 'dotenv/config'; 
import app from './src/app';


const PORT = process.env.PORT;
// const PORT = process.env.PORT || 5355;
// const PORT = 5012;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

process.on('SIGINT', () => {
    console.log('Server closed');
    process.exit(0);
});