using SymptoCareAPI.Models;
using SymptoCareAPI.Services;
using System.Web.Http;
using System.Web.Http.Cors;

namespace SymptoCareAPI.Controllers
{
    [EnableCors(origins: "*", headers: "*", methods: "*")]
    public class HealthController : ApiController
    {
        [HttpPost]
        [Route("api/health/analyze")]
        public IHttpActionResult Analyze(SymptomRequest request)
        {
            
            if (request == null || string.IsNullOrEmpty(request.symptoms))
            {
                return BadRequest("Symptoms Required");
            }

            
            var result = GeminiService.Analyze(request.symptoms);

            
            return Ok(new
            {
                condition = result.condition,
                probability = result.probability,
                specialist = result.specialist,
                suggestion = result.suggestion,

               
                clinics = "Apollo Clinic, City Hospital, Care Medical Center"
            });
        }
    }
}





