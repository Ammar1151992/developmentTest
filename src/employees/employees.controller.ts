import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  // EndPoint for receiving files from client
  @Post('uploadFile')
  @UseInterceptors(FileInterceptor('file'))
  async receivedEmployeesFile(@UploadedFile() file: Express.Multer.File) {    
    return await this.employeesService.readFileContent(file);
  }
}
