using Microsoft.AspNetCore.Mvc;
// Import namespaces
using Azure;
using Azure.AI.Language.QuestionAnswering;

namespace backend_api.Controllers;

[ApiController]
[Route("[controller]")]
public class ChatbotController : ControllerBase
{
    [HttpPost(Name = "PostQuestion/{question}")]
    public ActionResult<IEnumerable<KnowledgeBaseAnswer>> PostQuestion(ChatbotQuestion chatbotQuestion)
    {
        var question = chatbotQuestion.Question;
        try
        {
            // Get config settings from AppSettings
            IConfigurationBuilder builder = new ConfigurationBuilder().AddJsonFile("appsettings.json");
            IConfigurationRoot configuration = builder.Build();
            string aiSvcEndpoint = configuration["AIServicesEndpoint"];
            string aiSvcKey = configuration["AIServicesKey"];
            string projectName = configuration["QAProjectName"];
            string deploymentName = configuration["QADeploymentName"];

            // Create client using endpoint and key
            AzureKeyCredential credentials = new AzureKeyCredential(aiSvcKey);
            Uri endpoint = new Uri(aiSvcEndpoint);
            QuestionAnsweringClient aiClient = new QuestionAnsweringClient(endpoint, credentials);

            // Submit a question and display the answer

            QuestionAnsweringProject project = new QuestionAnsweringProject(projectName, deploymentName);
            Response<AnswersResult> response = aiClient.GetAnswers(question, project);
            return Ok(response.Value.Answers);


        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
            return BadRequest($"Error: {ex.Message}");
        }
    }
}