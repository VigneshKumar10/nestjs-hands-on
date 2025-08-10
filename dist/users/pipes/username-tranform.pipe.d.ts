import { ArgumentMetadata, PipeTransform } from "@nestjs/common";
export declare class UsernameTransformPipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata): any;
}
