from django.db import models

# Create your models here.
class Table(models.Model):
    number = models.IntegerField(unique=True)
    description = models.TextField(blank=True, null=True, max_length=255)

    class Meta:
        verbose_name = "Mesa"
        verbose_name_plural = "Mesas"

    def __str__(self):
        return str(self.number)