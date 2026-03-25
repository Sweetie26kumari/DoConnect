using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.DTOs
{
    public class UploadImageDto
    {
        public IFormFile File { get; set; }

        public int? QuestionId { get; set; }
        public int? AnswerId { get; set; }
    }
}
