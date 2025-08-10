import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class UsernameTransformPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if(metadata.type === 'body' && value.username) {
      return {
        ...value,
        username: value.username.toUpperCase(),
      };
    }
    return value;
  }
}