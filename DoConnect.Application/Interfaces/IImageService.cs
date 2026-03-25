using DoConnect.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Interfaces
{
    public interface IImageService
    {
        Task<string> UploadImageAsync(UploadImageDto dto);
    }
}
