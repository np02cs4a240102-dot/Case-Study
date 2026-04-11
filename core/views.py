from django.shortcuts import render
from .models import Material

def buyer_dashboard(request):
    # 1. Grab all materials added by your or other suppliers
    all_materials = Material.objects.all()
    
    # 2. Package them into a dictionary (context)
    context = {
        'materials': all_materials,
    }
    
    # 3. Send that package to your HTML file
    return render(request, 'dashboardbuyer.html', context)