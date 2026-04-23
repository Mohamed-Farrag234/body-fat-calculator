const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// السماح بالاتصال من الواجهة الأمامية وتحليل البيانات
app.use(cors());
app.use(express.json());

app.post('/api/calculate-fat', (req, res) => {
    const { weight, height, age, gender } = req.body;

    // التحقق من صحة البيانات
    if (!weight || !height || !age || !gender) {
        return res.status(400).json({ error: 'الرجاء إدخال جميع الحقول' });
    }

    // حساب مؤشر كتلة الجسم (BMI)
    const heightInMeters = height / 100;
    const bmi = weight / Math.pow(heightInMeters, 2);

    // تحديد قيمة الجنس (1 للذكور، 0 للإناث)
    const genderValue = gender === 'male' ? 1 : 0;

    // حساب نسبة الدهون في الجسم
    const bodyFatPercentage = (1.20 * bmi) + (0.23 * age) - (10.8 * genderValue) - 5.4;

    res.json({ 
        bmi: bmi.toFixed(1),
        bodyFatPercentage: bodyFatPercentage.toFixed(1) 
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});