using Newtonsoft.Json.Linq;
using RestSharp;
using System.Collections.Generic;
using System.Linq;
using System;
using System.Configuration;
using System.Threading;
using System.Web;
using System.Text.RegularExpressions;

namespace SymptoCareAPI.Services
{
    public class GeminiService
    {
        public static (string condition, int probability, string specialist, string suggestion) Analyze(string symptoms)
        {
            try
            {
                var apiKey = ConfigurationManager.AppSettings["GeminiKey"];

                var client = new RestClient(
                    $"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={apiKey}"
                );

                var request = new RestRequest("",RestSharp.Method.Post);
                request.AddHeader("Content-Type", "application/json");

                var body = new
                {
                    contents = new[]
                    {
                        new {
                            parts = new[]
                            {
                                new {
                                    text = $"User symptoms: {symptoms}. Return ONLY JSON like {{ \"condition\":\"\", \"probability\": 0, \"specialist\": \"\", \"suggestion\":\"\" }}"
                                }
                            }
                        }
                    }
                };

                request.AddJsonBody(body);

                RestResponse response = null;

                for (int i = 0; i < 3; i++)
                {
                    response = client.Execute(request);

                    if (!string.IsNullOrEmpty(response.Content) &&
                        !response.Content.Contains("503") &&
                        !response.Content.Contains("429"))
                    {
                        break;
                    }

                    Thread.Sleep(2000);
                }

                if (string.IsNullOrEmpty(response.Content) ||
                    response.Content.Contains("error") ||
                    response.Content.Contains("503") ||
                    response.Content.Contains("429"))
                {
                    return GetFallback(symptoms);
                }

                var json = JObject.Parse(response.Content);

                var text = json["candidates"]?[0]?["content"]?["parts"]?[0]?["text"]?.ToString();

                if (string.IsNullOrEmpty(text))
                {
                    return GetFallback(symptoms);
                }

                text = text.Replace("```json", "").Replace("```", "").Trim();

                var aiJson = JObject.Parse(text);

                string condition = aiJson["condition"]?.ToString() ?? "Unknown";
                int probability = aiJson["probability"] != null ? (int)aiJson["probability"] : 60;
                string specialist = aiJson["specialist"]?.ToString() ?? "General Physician";
                string suggestion = aiJson["suggestion"]?.ToString() ?? "Consult doctor";

                return (condition, probability, specialist, suggestion);
            }
            catch
            {
                return GetFallback(symptoms);
            }
        }

        
        private static (string condition, int probability, string specialist, string suggestion) GetFallback(string symptoms)
        {
            string text = symptoms.ToLower();

            if (text.Contains("fever"))
                return ("Viral Fever", 75, "General Physician", "Take rest and drink fluids");

            if (text.Contains("cold") || text.Contains("cough"))
                return ("Common Cold", 65, "General Physician", "Drink warm fluids");

            if (text.Contains("headache"))
                return ("Headache", 60, "General Physician", "Take rest and reduce stress");

            if (text.Contains("hairfall") || text.Contains("hair loss"))
                return ("Hair Loss", 70, "Dermatologist", "Use proper hair care products");

            if (text.Contains("itching") || text.Contains("rash"))
                return ("Skin Allergy", 65, "Dermatologist", "Apply medicated creams");

            if (text.Contains("pimples") || text.Contains("acne"))
                return ("Acne", 60, "Dermatologist", "Maintain skin hygiene");

            if (text.Contains("stomach pain") || text.Contains("gas"))
                return ("Gastric Issue", 70, "Gastroenterologist", "Avoid spicy food");

            if (text.Contains("vomiting") || text.Contains("nausea"))
                return ("Food Poisoning", 75, "General Physician", "Stay hydrated");

            if (text.Contains("diarrhea"))
                return ("Loose Motion", 75, "General Physician", "Drink ORS");

            if (text.Contains("chest pain"))
                return ("Heart Issue", 80, "Cardiologist", "Consult doctor immediately");

            if (text.Contains("breathing") || text.Contains("shortness of breath"))
                return ("Respiratory Issue", 78, "Pulmonologist", "Seek medical help");

            if (text.Contains("dizziness"))
                return ("Vertigo", 65, "Neurologist", "Avoid sudden movements");

            if (text.Contains("back pain"))
                return ("Back Pain", 70, "Orthopedic", "Do light exercises");

            if (text.Contains("joint pain"))
                return ("Arthritis", 72, "Orthopedic", "Take calcium rich diet");

            if (text.Contains("eye pain") || text.Contains("red eye"))
                return ("Eye Infection", 68, "Ophthalmologist", "Avoid screen exposure");

            if (text.Contains("ear pain"))
                return ("Ear Infection", 67, "ENT Specialist", "Consult ENT doctor");

            if (text.Contains("tooth pain"))
                return ("Tooth Decay", 70, "Dentist", "Avoid sugary foods");

            if (text.Contains("weight loss"))
                return ("Metabolic Issue", 65, "General Physician", "Check diet");

            if (text.Contains("weight gain"))
                return ("Obesity", 60, "Nutritionist", "Exercise regularly");

            if (text.Contains("anxiety") || text.Contains("stress"))
                return ("Anxiety", 70, "Psychiatrist", "Practice relaxation");

            if (text.Contains("depression"))
                return ("Depression", 75, "Psychologist", "Seek counseling");

            if (text.Contains("sore throat"))
                return ("Throat Infection", 68, "ENT Specialist", "Drink warm liquids");

            if (text.Contains("fatigue") || text.Contains("tired"))
                return ("Weakness", 60, "General Physician", "Take proper rest");

            if (text.Contains("high sugar") || text.Contains("diabetes"))
                return ("Diabetes", 80, "Endocrinologist", "Monitor sugar levels");

            if (text.Contains("high bp") || text.Contains("blood pressure"))
                return ("Hypertension", 78, "Cardiologist", "Reduce salt intake");

            if (text.Contains("migraine"))
                return ("Migraine", 75, "Neurologist", "Avoid bright light and take proper rest");

            if (text.Contains("insomnia") || text.Contains("sleep problem"))
                return ("Sleep Disorder", 70, "Neurologist", "Maintain proper sleep schedule");

            if (text.Contains("constipation"))
                return ("Constipation", 65, "Gastroenterologist", "Eat fiber-rich foods");

            if (text.Contains("ulcer"))
                return ("Stomach Ulcer", 75, "Gastroenterologist", "Avoid spicy foods");

            if (text.Contains("allergy") || text.Contains("sneezing"))
                return ("Allergy", 65, "Allergist", "Avoid allergens");

            if (text.Contains("thyroid"))
                return ("Thyroid Disorder", 78, "Endocrinologist", "Check hormone levels");

            if (text.Contains("pcos") || text.Contains("irregular periods"))
                return ("PCOS", 75, "Gynecologist", "Consult specialist");

            if (text.Contains("pregnancy"))
                return ("Pregnancy Care", 80, "Gynecologist", "Regular checkups needed");

            if (text.Contains("knee pain"))
                return ("Knee Pain", 70, "Orthopedic", "Avoid heavy strain");

            if (text.Contains("fracture"))
                return ("Bone Fracture", 85, "Orthopedic", "Immediate medical attention required");

            if (text.Contains("sinus"))
                return ("Sinusitis", 70, "ENT Specialist", "Steam inhalation helps");

            if (text.Contains("asthma"))
                return ("Asthma", 80, "Pulmonologist", "Avoid dust and allergens");

            if (text.Contains("covid"))
                return ("COVID-19", 85, "General Physician", "Isolate and consult doctor");

            if (text.Contains("burn"))
                return ("Burn Injury", 70, "General Physician", "Apply cold water immediately");

            if (text.Contains("cuts") || text.Contains("wound"))
                return ("Wound Injury", 65, "General Physician", "Clean and bandage properly");

            if (text.Contains("food allergy"))
                return ("Food Allergy", 70, "Allergist", "Avoid trigger foods");

            if (text.Contains("eye vision") || text.Contains("blurred vision"))
                return ("Vision Problem", 72, "Ophthalmologist", "Get eye test done");

            if (text.Contains("ear ringing"))
                return ("Tinnitus", 68, "ENT Specialist", "Avoid loud sounds");

            if (text.Contains("memory loss"))
                return ("Memory Loss", 75, "Neurologist", "Consult specialist");

            if (text.Contains("paralysis"))
                return ("Paralysis", 90, "Neurologist", "Immediate medical attention required");

            if (text.Contains("kidney pain"))
                return ("Kidney Issue", 80, "Nephrologist", "Drink plenty of water");

            if (text.Contains("urine infection"))
                return ("UTI", 75, "Urologist", "Drink fluids and consult doctor");

            if (text.Contains("liver problem"))
                return ("Liver Disease", 80, "Hepatologist", "Avoid alcohol");

            if (text.Contains("high cholesterol"))
                return ("High Cholesterol", 70, "Cardiologist", "Follow healthy diet");

            if (text.Contains("low bp"))
                return ("Low Blood Pressure", 65, "General Physician", "Stay hydrated");


            return ("General Illness", 50, "General Physician", "Consult doctor for proper diagnosis");
        }
    }
}





