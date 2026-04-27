import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    weight: '',
    height: ''
  });

  const [result, setResult] = useState(null);

  const getBMICategory = (bmi) => {
    const b = parseFloat(bmi);

    if (b < 16) return {
      label: 'نحافة شديدة جداً',
      color: '#b91c1c',
      info: 'أنت في مرحلة نحافة مفرطة، يجب استشارة طبيب.',
      tips: [
        'تناول 5-6 وجبات يومياً',
        'ركز على الأطعمة عالية السعرات مثل المكسرات والعسل',
        'اشرب عصائر طبيعية مع الوجبات',
        'ممارسة تمارين مقاومة لزيادة الكتلة العضلية'
      ]
    };

    if (b < 18.5) return {
      label: 'نحافة',
      color: '#ef4444',
      info: 'وزنك أقل من الطبيعي، حاول زيادة السعرات الصحية.',
      tips: [
        'زيادة السعرات تدريجياً',
        'تناول البروتين (بيض، فراخ، تونة)',
        'إضافة زبدة فول سوداني أو زيت زيتون للأكل',
        'تقليل الوجبات السريعة والتركيز على أكل نظيف'
      ]
    };

    if (b < 25) return {
      label: 'وزن مثالي (مظبوط)',
      color: '#10b981',
      info: 'ما شاء الله! وزنك مثالي جداً بالنسبة لطولك.',
      tips: [
        'حافظ على نظامك الغذائي الحالي',
        'مارس الرياضة 3-4 مرات أسبوعياً',
        'اشرب مياه بكميات كافية',
        'قلل السكريات المصنعة'
      ]
    };

    if (b < 30) return {
      label: 'زيادة في الوزن',
      color: '#3b82f6',
      info: 'أنت فوق الوزن المثالي بقليل، ابدأ بالنشاط البدني.',
      tips: [
        'تقليل السكريات والمشروبات الغازية',
        'المشي يومياً 30 دقيقة',
        'تقليل الأكل المقلي',
        'زيادة الخضار والبروتين'
      ]
    };

    if (b < 35) return {
      label: 'سمنة (مرحلة أولى)',
      color: '#f59e0b',
      info: 'وزنك دخل في نطاق السمنة، يفضل اتباع حمية غذائية.',
      tips: [
        'تقليل السعرات اليومية',
        'الابتعاد عن الوجبات السريعة',
        'ممارسة الكارديو (جري - مشي)',
        'تنظيم مواعيد الأكل'
      ]
    };

    if (b < 40) return {
      label: 'سمنة (مرحلة ثانية)',
      color: '#ea580c',
      info: 'سمنة متوسطة الخطورة، يجب البدء في تقليل الوزن.',
      tips: [
        'استشارة أخصائي تغذية',
        'تقليل الكربوهيدرات',
        'ممارسة الرياضة بانتظام',
        'الابتعاد عن السكريات تماماً'
      ]
    };

    return {
      label: 'سمنة مفرطة (خطرة)',
      color: '#991b1b',
      info: 'تحذير: الوزن مرتفع جداً ويؤثر على صحتك بشكل مباشر.',
      tips: [
        'استشارة طبيب فوراً',
        'اتباع نظام غذائي صارم',
        'مراقبة السعرات يومياً',
        'بدء نشاط بدني تدريجي تحت إشراف'
      ]
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.weight || !formData.height) return;

    const weight = parseFloat(formData.weight);
    const heightInMeters = parseFloat(formData.height) / 100;

    const bmi = weight / (heightInMeters * heightInMeters);
    const finalBMI = bmi.toFixed(1);

    setResult({
      bmi: finalBMI,
      status: getBMICategory(finalBMI)
    });
  };

  return (
    <div
      style={{ backgroundColor: '#f3f4f6' }}
      className="min-h-screen flex items-center justify-center p-6"
      dir="rtl"
    >
      <div
        style={{ backgroundColor: '#23d21d' }}
        className="w-full max-w-lg rounded-[3rem] shadow-2xl p-10 text-right"
      >
        <h1
          style={{ color: '#3843d9' }}
          className="text-3xl font-black mb-8 text-center leading-tight"
        >
          حاسبة مؤشر كتلة الجسم (BMI)
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-slate-800 font-bold mb-2 mr-4 text-sm">
                الوزن بالكيلوجرام
              </label>
              <input
                type="number"
                placeholder="مثال: 75"
                className="w-full bg-white border-none rounded-full py-4 px-6 outline-none shadow-sm text-lg"
                onChange={(e) =>
                  setFormData({ ...formData, weight: e.target.value })
                }
                required
              />
            </div>

            <div>
              <label className="block text-slate-800 font-bold mb-2 mr-4 text-sm">
                الطول بالسنتيمتر
              </label>
              <input
                type="number"
                placeholder="مثال: 170"
                className="w-full bg-white border-none rounded-full py-4 px-6 outline-none shadow-sm text-lg"
                onChange={(e) =>
                  setFormData({ ...formData, height: e.target.value })
                }
                required
              />
            </div>
          </div>

          <button
            type="submit"
            style={{ backgroundColor: '#1e293b' }}
            className="w-full text-white font-black py-5 rounded-full shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-xl mt-4"
          >
            احسب حالتي الآن 🚀
          </button>
        </form>

        {result && result.status && (
          <div className="mt-10 p-8 bg-white/40 rounded-[2.5rem] text-center border border-white/20 animate-in fade-in zoom-in duration-500">
            <p className="text-slate-700 font-bold mb-2 text-sm uppercase tracking-widest">
              نتيجة مؤشر الكتلة (BMI)
            </p>

            <div className="text-7xl font-black text-slate-900 mb-6 tracking-tighter">
              {result.bmi}
            </div>

            <div
              style={{ backgroundColor: result.status.color }}
              className="inline-block px-8 py-3 rounded-full text-white font-black shadow-lg mb-6 text-lg"
            >
              {result.status.label}
            </div>

            <div className="bg-white/60 p-5 rounded-2xl border border-white/30 text-slate-900 font-medium leading-relaxed">
              {result.status.info}
            </div>

            {/* نصايح التغذية */}
            <ul className="mt-6 text-right space-y-3">
              {result.status.tips.map((tip, index) => (
                <li
                  key={index}
                  className="bg-white/80 p-4 rounded-xl shadow-sm text-slate-800 font-medium"
                >
                  ✅ {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;