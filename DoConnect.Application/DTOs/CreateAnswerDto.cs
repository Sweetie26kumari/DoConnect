using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.DTOs
{
    public class CreateAnswerDto
    {
        public int QuestionId { get; set; }
        public string AnswerText { get; set; }
    }
}
