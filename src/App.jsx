import * as React from 'react'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ThemeToggle,
  ToastProvider,
  useToast,
} from '@/components/ui'
import { Bell, ChevronDown, Mail, MoreHorizontal, Search, Settings, User } from 'lucide-react'

const setPalette = (name) => {
  document.documentElement.dataset.palette = name
}

function Demo() {
  const { toast } = useToast()
  const [notifications, setNotifications] = React.useState(true)
  const [marketing, setMarketing] = React.useState(false)
  const [progress, setProgress] = React.useState(72)

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <Badge variant="secondary" className="mb-3">Biblioteca UI</Badge>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Componentes reutilizáveis
          </h1>
        </div>
        <ThemeToggle />
      </header>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Paleta da aplicação</CardTitle>
          <CardDescription>Altere as cores globais sem modificar os componentes.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {['violeta', 'floresta', 'vinho', 'mostarda', 'lavanda', 'terracota', 'ceu', 'esmeralda', 'ameixa', 'rosa', 'ambar'].map((palette) => (
            <Button
              key={palette}
              variant="outline"
              size="sm"
              onClick={() => setPalette(palette)}
            >
              {palette}
            </Button>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Formulários</CardTitle>
            <CardDescription>Campos, rótulos e controles básicos.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" iconLeft={<Mail />} placeholder="nome@empresa.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" placeholder="Digite sua senha" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profile">Perfil</Label>
              <Select defaultValue="designer">
                <SelectTrigger id="profile" />
                <SelectContent>
                  <SelectItem value="designer">Designer</SelectItem>
                  <SelectItem value="developer">Desenvolvedor</SelectItem>
                  <SelectItem value="product">Produto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Mensagem</Label>
              <Textarea id="message" placeholder="Escreva uma mensagem..." />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox defaultChecked />
                Aceito os termos
              </label>
              <label className="flex items-center justify-between gap-3 text-sm">
                Marketing
                <Switch checked={marketing} onCheckedChange={setMarketing} />
              </label>
            </div>

            <Separator />

            <label className="flex items-center justify-between gap-3 text-sm">
              Notificações
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </label>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Cancelar</Button>
            <Button onClick={() => toast({ title: 'Formulário salvo', description: 'Os dados foram atualizados.', variant: 'success' })}>
              Salvar
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Botões e badges</CardTitle>
            <CardDescription>Variantes de ação e estados visuais.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Button>Primário</Button>
              <Button variant="secondary">Secundário</Button>
              <Button variant="outline">Contorno</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Excluir</Button>
              <Button isLoading>Carregando</Button>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Rascunho</Badge>
              <Badge variant="success">Concluído</Badge>
              <Badge variant="destructive">Erro</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Conclusão do perfil</span>
                <span className="text-fg-muted">{progress}%</span>
              </div>
              <Progress value={progress} />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setProgress((current) => (current >= 100 ? 30 : current + 10))}
              >
                Avançar progresso
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Navegação</CardTitle>
            <CardDescription>Abas e agrupamento de conteúdo.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="resumo">
              <TabsList>
                <TabsTrigger value="resumo">Resumo</TabsTrigger>
                <TabsTrigger value="detalhes">Detalhes</TabsTrigger>
                <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
              </TabsList>
              <TabsContent value="resumo">
                <p className="rounded-control border border-line bg-muted p-4 text-sm">
                  Visão geral do projeto e indicadores principais.
                </p>
              </TabsContent>
              <TabsContent value="detalhes">
                <p className="rounded-control border border-line bg-muted p-4 text-sm">
                  Informações detalhadas sobre o registro selecionado.
                </p>
              </TabsContent>
              <TabsContent value="configuracoes">
                <p className="rounded-control border border-line bg-muted p-4 text-sm">
                  Preferências e opções avançadas da aplicação.
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overlays e menus</CardTitle>
            <CardDescription>Diálogo, popover e menu suspenso.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger>
                <Button>Confirmar ação</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirmar exclusão</DialogTitle>
                  <DialogDescription>
                    Esta ação não pode ser desfeita. Deseja continuar?
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline">Cancelar</Button>
                  <Button variant="destructive">Excluir</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Popover>
              <PopoverTrigger>
                <Button variant="outline">Abrir popover</Button>
              </PopoverTrigger>
              <PopoverContent align="start">
                <div className="space-y-2">
                  <p className="font-semibold">Informações rápidas</p>
                  <p className="text-sm text-fg-muted">Este conteúdo fica preso ao elemento acionador.</p>
                </div>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="secondary" iconRight={<ChevronDown />}>
                  Opções
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Minha conta</DropdownMenuLabel>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" /> Perfil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" /> Configurações
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => toast({ title: 'Ação executada', description: 'O menu respondeu ao clique.' })}>
                  <Bell className="mr-2 h-4 w-4" /> Mostrar aviso
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="ghost" size="icon" aria-label="Mais opções">
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Duplicar</DropdownMenuItem>
                <DropdownMenuItem>Arquivar</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Busca de comandos</CardTitle>
            <CardDescription>Filtre itens digitando no campo de busca.</CardDescription>
          </CardHeader>
          <CardContent>
            <Command className="border border-line">
              <CommandInput placeholder="Buscar ação..." />
              <CommandList>
                <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
                <CommandGroup>
                  <CommandItem onSelect={() => toast({ title: 'Criar projeto', description: 'Comando selecionado.' })}>
                    <Search className="mr-2 h-4 w-4" /> Criar projeto
                  </CommandItem>
                  <CommandItem onSelect={() => toast({ title: 'Convidar pessoas', description: 'Comando selecionado.' })}>
                    <User className="mr-2 h-4 w-4" /> Convidar pessoas
                  </CommandItem>
                  <CommandItem onSelect={() => toast({ title: 'Configurações', description: 'Comando selecionado.' })}>
                    <Settings className="mr-2 h-4 w-4" /> Abrir configurações
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              onClick={() => toast({ title: 'Salvo!', description: 'Exemplo de toast padrão.' })}
            >
              Mostrar toast
            </Button>
            <Button
              className="ml-2"
              variant="destructive"
              onClick={() => toast({ title: 'Erro encontrado', description: 'Exemplo de toast destrutivo.', variant: 'destructive' })}
            >
              Mostrar erro
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  )
}
