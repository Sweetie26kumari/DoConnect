using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.DTOs
{
    public class AnswerDto
    {
        public int Id { get; set; }
        public string AnswerText { get; set; }
        public string Username { get; set; }
        public DateTime CreatedDate { get; set; }
    }
}
