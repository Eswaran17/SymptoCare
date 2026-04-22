using Newtonsoft.Json.Linq;
using RestSharp;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Web;



namespace SymptoCareAPI.Services
{
    public class OpenAIService
    {
        public static (string condition, int probability, string specialist, string suggestion) AnalyzeSymptoms(string symptoms)
        {
            try
            {
                var client = new RestClient("https://api.openai.com/v1/chat/completions");
                var request = new RestRequest("",RestSharp.Method.Post);

                request.AddHeader("Authorization", "Bearer " + ConfigurationManager.AppSettings["OpenAIKey"]);
                request.AddHeader("Content-Type", "application/json");

                var body = new
                {
                    model = "gpt-3.5-turbo",
                    messages = new[]
                    {
                new {
                    role = "user",
                    content = $"User symptoms: {symptoms}. Give condition, probability (in %), specialist and suggestion."
                }
            }
                };

                request.AddJsonBody(body);

                var response = client.Execute(request);
                var raw = response.Content;

                var json = JObject.Parse(response.Content);
                var text = json["choices"][0]["message"]["content"].ToString();

                
                string condition = "General Condition";
                int probability = 60;
                string specialist = "General Physician";

                if (text.ToLower().Contains("fever"))
                {
                    condition = "Viral Fever";
                    probability = 70;
                }
                else if (text.ToLower().Contains("hair"))
                {
                    condition = "Hair Loss (Alopecia)";
                    probability = 65;
                    specialist = "Dermatologist";
                }

                return (condition, probability, specialist, text);
            }
            catch
            {
              
                return ("General Condition", 50, "General Physician", "Please consult a doctor.");
            }
        }
    }
}


