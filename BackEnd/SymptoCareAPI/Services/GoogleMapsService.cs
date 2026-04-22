using RestSharp;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Web;

namespace SymptoCareAPI.Services
{
    public class GoogleMapsService
    {
        public string GetNearbyClinics(string location)
        {
            var apiKey = ConfigurationManager.AppSettings["GoogleMapsKey"];

            var client = new RestClient(
                $"https://maps.googleapis.com/maps/api/place/textsearch/json?query=clinic+in+{location}&key={apiKey}"
            );

            var request = new RestRequest("",RestSharp.Method.Get);

            var response = client.Execute(request);

            return response.Content;
        }
    }
}