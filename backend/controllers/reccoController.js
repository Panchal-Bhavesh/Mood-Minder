const { spawn } = require('child_process');
const fs = require('fs');
const Papa = require('papaparse');
 
exports.getRecommendation = (req, res) => {   
    const { activity, weather } = req.body;
  
    console.log(activity, weather);
    const pythonProcess = spawn('python', ['recco.py', activity, weather]);
    console.log(activity, weather);

    pythonProcess.stdout.on('data', (data) => {
        const output = data.toString().trim(); 
        console.log('Received data from Python:', output);

        try {
            const recommendations = JSON.parse(output);
            res.status(200).json({ success: true, recommendations });
        } catch (error) {
            console.error('Error parsing data:', error);
            res.status(500).json({ success: false, message: 'Failed to parse recommendation' });
        }
    });

    pythonProcess.stderr.on('data', (error) => {
        console.error('Python error:', error.toString());
        res.status(500).json({ success: false, message: 'An error occurred while processing your request.' });
    });

    pythonProcess.on('close', (code) => {
        console.log(`Python process exited with code: ${code}`);
    }); 
};
    
exports.getFoodRecommendation = (req, res) => {
    const { diet, course, weather } = req.body;
    console.log(diet, course, weather); 
    const pythonProcess = spawn('python', ['reccofood.py', diet, course, weather]);

    pythonProcess.stdout.on('data', (data) => {
        const output = data.toString().trim();
        console.log('Received data from Python:', output);

        try {
            const recommendations = JSON.parse(output);
            res.status(200).json({ success: true, recommendations });
        } catch (error) {
            console.error('Error parsing data:', error);
            res.status(500).json({ success: false, message: 'Failed to parse recommendation' });
        }
    });

    pythonProcess.stderr.on('data', (error) => {
        console.error('Python error:', error.toString());
        res.status(500).json({ success: false, message: 'An error occurred while processing your request.' });
    });

    pythonProcess.on('close', (code) => {
        console.log(`Python process exited with code: ${code}`);
    });
};

exports.getMusicRecommendation = (req, res) => {
    const { music, artist, weather } = req.body;
  
    console.log(music, artist, weather);
  
    const pythonProcess = spawn('python', ['reccomusic.py', music, artist, weather]);

    pythonProcess.stdout.on('data', (data) => {
        const output = data.toString().trim();
        console.log('Received data from Python:', output);

        try {
            const recommendations = JSON.parse(output);
            res.status(200).json({ success: true, recommendations });
        } catch (error) {
            console.error('Error parsing data:', error);
            res.status(500).json({ success: false, message: 'Failed to parse recommendation' });
        }
    });

    pythonProcess.stderr.on('data', (error) => {
        console.error('Python error:', error.toString());
        res.status(500).json({ success: false, message: 'An error occurred while processing your request.' });
    });

    pythonProcess.on('close', (code) => {  
        console.log(`Python process exited with code: ${code}`);
    });
};  

exports.getMusic = (req,res) => {
    fs.readFile(`${__dirname}/csv/Updated_Music_New.csv`, 'utf8', (err, data) => {
        if (err) {
          console.error('Error reading the file', err);
          return;
        }
         
        const results = Papa.parse(data, {
          header: true, 
          dynamicTyping: true,
        });
      
        console.log(results.data);
        const result = results.data
        res.status(201).json(result);

      });
}

exports.getFood = (req,res) => {
    fs.readFile(`${__dirname}/csv/food_new (1).csv`, 'utf8', (err, data) => {
        if (err) {
          console.error('Error reading the file', err);
          return;
        }
      
        const results = Papa.parse(data, {
          header: true, 
          dynamicTyping: true,
        });
      
        console.log(results.data);  
        const result = results.data
        res.status(201).json(result);

      });
}
  
exports.getActivityDataFunc = (req,res) => {
    fs.readFile(`${__dirname}/csv/activity_final_csv.csv`, 'utf8', (err, data) => {
        if (err) {
          console.error('Error reading the file', err);
          return;
        }
      
        const results = Papa.parse(data, {
          header: true, 
          dynamicTyping: true,
        });
      
        console.log(results.data);
        const result = results.data
        res.status(201).json(result);

      });
}