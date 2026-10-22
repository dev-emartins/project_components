import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter,
  Button,
  ThemeToggle
} from '@/components/ui'

function App() {
  return (
    <div className="p-8 min-h-screen bg-bg-main text-text-main transition-colors duration-300">

      {/* Cabeçalho com o botão de tema */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Meu App</h1>
        <ThemeToggle />
      </header>
      
      <Card className="w-87.5">
        <CardHeader>
          <CardTitle>Bem-vindo ao Projeto</CardTitle>
          <CardDescription>
            Este card está usando os tokens de cor do seu arquivo root.txt.
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <p className="text-sm text-text-muted">
            O botão abaixo já possui o estado de loading e suporte a ícones integrados.
          </p>
        </CardContent>
        
        <CardFooter className="flex justify-end">
          <Button>Clique aqui</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default App;