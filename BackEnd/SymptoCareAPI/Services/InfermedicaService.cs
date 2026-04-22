using RestSharp;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Web;
namespace SymptoCareAPI.Services
{
    public class InfermedicaService
    {
        public string AnalyzeSymptoms(string symptoms)
        {
            var client = new RestClient("https://api.infermedica.com/v3/diagnosis");

            var request = new RestRequest("",RestSharp.Method.Post);
            request.AddHeader("App-Id", ConfigurationManager.AppSettings["InfermedicaAppId"]);
            request.AddHeader("App-Key", ConfigurationManager.AppSettings["InfermedicaAppKey"]);
            request.AddHeader("Content-Type", "application/json");

            var body = new
            {
                text = symptoms
            };

            request.AddJsonBody(body);

            var response = client.Execute(request);

            return response.Content;
        }
    }
}
