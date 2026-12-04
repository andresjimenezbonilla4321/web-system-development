export const requestLogger = (request, response, next) => {
 
  const body =
    request.body && request.body.password  //nunca se imprimen las passwords en los logs
      ? { ...request.body, password: '***' }
      : request.body;

  console.log('Method:', request.method);
  console.log('Path:  ', request.path);
  console.log('Body:  ', body);
  console.log('---');
  next();
};